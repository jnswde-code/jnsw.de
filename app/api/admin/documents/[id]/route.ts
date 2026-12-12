import { isActiveSuperadmin, requireAppUser } from "../../../../auth";
import { isSameOrigin } from "../../../../request-security";
import { deleteAdminDocument, getAdminDocumentBinary } from "../../../../../db/admin-documents";
import { parseByteRange } from "../../../../../db/admin-documents-codec";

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
  const totalSize = result.bytes.byteLength;

  if (!download) {
    const range = parseByteRange(request.headers.get("range"), totalSize);
    if (range === "unsatisfiable") {
      return new Response(null, {
        status: 416,
        headers: {
          "Content-Range": `bytes */${totalSize}`,
          ...privateHeaders,
        },
      });
    }
    if (range) {
      const slice = result.bytes.subarray(range.start, range.end + 1);
      return new Response(new Uint8Array(slice), {
        status: 206,
        headers: {
          "Content-Type": result.document.contentType,
          "Content-Length": String(slice.byteLength),
          "Content-Range": `bytes ${range.start}-${range.end}/${totalSize}`,
          "Accept-Ranges": "bytes",
          "Content-Disposition": `inline; filename="${result.document.fileName}"`,
          "X-Content-Type-Options": "nosniff",
          ...privateHeaders,
        },
      });
    }
  }

  return new Response(new Uint8Array(result.bytes), {
    status: 200,
    headers: {
      "Content-Type": result.document.contentType,
      "Content-Length": String(totalSize),
      "Accept-Ranges": "bytes",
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
