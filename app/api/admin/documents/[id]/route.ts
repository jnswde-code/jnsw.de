import { isActiveSuperadmin, requireAppUser } from "../../../../auth";
import { isSameOrigin } from "../../../../request-security";
import { deleteAdminDocument, getAdminDocumentBinary } from "../../../../../db/admin-documents";

const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

function denied(status: number, error: string) {
  return Response.json({ error }, { status, headers: privateHeaders });
}

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  const actor = await requireAppUser();
  if (!actor) return denied(401, "Authentication required");
  if (!isActiveSuperadmin(actor)) return denied(403, "Superadmin access required");

  const { id } = await params;
  const result = await getAdminDocumentBinary(id);
  if (!result) return denied(404, "Dokument nicht gefunden.");

  const download = new URL(request.url).searchParams.get("download") === "1";
  const disposition = download ? "attachment" : "inline";

  return new Response(new Uint8Array(result.bytes), {
    status: 200,
    headers: {
      "Content-Type": result.document.contentType,
      "Content-Length": String(result.bytes.byteLength),
      "Content-Disposition": `${disposition}; filename="${result.document.fileName}"`,
      "X-Content-Type-Options": "nosniff",
      ...privateHeaders,
    },
  });
}

export async function DELETE(request: Request, { params }: Context) {
  if (!isSameOrigin(request)) return denied(403, "Invalid origin");
  const actor = await requireAppUser();
  if (!actor) return denied(401, "Authentication required");
  if (!isActiveSuperadmin(actor)) return denied(403, "Superadmin access required");

  const { id } = await params;
  const deleted = await deleteAdminDocument(id);
  return deleted
    ? Response.json({ deleted: true }, { headers: privateHeaders })
    : denied(404, "Dokument nicht gefunden.");
}
