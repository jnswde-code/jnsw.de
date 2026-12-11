import { isActiveSuperadmin, requireAppUser } from "../../../auth";
import { isSameOrigin } from "../../../request-security";
import { createAdminDocument, listAdminDocuments } from "../../../../db/admin-documents";
import {
  type AdminDocumentCategory,
  adminDocumentCategories,
  detectVaultAssetType,
  maxAdminDocumentSize,
} from "../../../../db/admin-documents-codec";

const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

function denied(status: number, error: string) {
  return Response.json({ error }, { status, headers: privateHeaders });
}

export async function GET() {
  const actor = await requireAppUser();
  if (!actor) return denied(401, "Authentication required");
  if (!isActiveSuperadmin(actor)) return denied(403, "Superadmin access required");
  const documents = await listAdminDocuments();
  return Response.json({ documents }, { headers: privateHeaders });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return denied(403, "Invalid origin");
  const actor = await requireAppUser();
  if (!actor) return denied(401, "Authentication required");
  if (!isActiveSuperadmin(actor)) return denied(403, "Superadmin access required");

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File) || file.size === 0 || file.size > maxAdminDocumentSize) {
    return denied(400, "Bitte lade eine PDF- oder MP4-Datei bis maximal 25 MB hoch.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const contentType = detectVaultAssetType(file.name, file.type, bytes);
  if (!contentType) {
    return denied(400, "Nur gültige PDF- oder MP4-Dateien sind erlaubt.");
  }

  const rawCategory = typeof form?.get("category") === "string" ? String(form.get("category")) : "";
  const defaultCategory: AdminDocumentCategory =
    contentType === "video/mp4" ? "marketing" : "businessplan";
  const category: AdminDocumentCategory = adminDocumentCategories.includes(
    rawCategory as AdminDocumentCategory,
  )
    ? (rawCategory as AdminDocumentCategory)
    : defaultCategory;

  const rawTitle = typeof form?.get("title") === "string" ? String(form.get("title")).trim() : "";
  const title = (rawTitle || file.name.replace(/\.(pdf|mp4)$/i, "")).slice(0, 160);
  const summary =
    typeof form?.get("summary") === "string"
      ? String(form.get("summary")).trim().slice(0, 500)
      : "";

  const document = await createAdminDocument({
    uploadedByUserId: actor.id,
    title,
    category,
    summary,
    fileName: file.name,
    contentType,
    bytes,
  });

  return Response.json({ document }, { status: 201, headers: privateHeaders });
}
