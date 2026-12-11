import { asc, desc, eq } from "drizzle-orm";
import { getDb } from ".";
import {
  type AdminDocumentCategory,
  type AdminVaultContentType,
  computeSha256Hex,
  decodeDocumentChunks,
  encodeDocumentChunks,
  sanitizeAssetFileName,
} from "./admin-documents-codec";
import { adminDocumentChunks, adminDocuments } from "./schema";

export type AdminDocumentSummary = typeof adminDocuments.$inferSelect;

export async function listAdminDocuments(): Promise<AdminDocumentSummary[]> {
  return getDb().select().from(adminDocuments).orderBy(desc(adminDocuments.createdAt));
}

export async function createAdminDocument(input: {
  uploadedByUserId: string;
  title: string;
  category: AdminDocumentCategory;
  summary: string;
  fileName: string;
  contentType?: AdminVaultContentType;
  bytes: Uint8Array;
}): Promise<AdminDocumentSummary> {
  const db = getDb();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const contentType: AdminVaultContentType = input.contentType ?? "application/pdf";
  const chunks = encodeDocumentChunks(input.bytes);
  const sha256 = await computeSha256Hex(input.bytes);
  const safeFileName = sanitizeAssetFileName(input.fileName, contentType);

  const [document] = await db
    .insert(adminDocuments)
    .values({
      id,
      uploadedByUserId: input.uploadedByUserId,
      title: input.title,
      category: input.category,
      summary: input.summary,
      fileName: safeFileName,
      contentType,
      size: input.bytes.length,
      chunkCount: chunks.length,
      sha256,
      createdAt: now,
      updatedAt: now,
    })
    .returning();

  try {
    for (let index = 0; index < chunks.length; index += 1) {
      await db.insert(adminDocumentChunks).values({
        id: crypto.randomUUID(),
        documentId: id,
        chunkIndex: index,
        dataBase64: chunks[index],
      });
    }
  } catch (error) {
    await db
      .delete(adminDocuments)
      .where(eq(adminDocuments.id, id))
      .catch(() => undefined);
    throw error;
  }

  return document;
}

export async function getAdminDocumentBinary(
  id: string,
): Promise<{ document: AdminDocumentSummary; bytes: Uint8Array } | null> {
  const db = getDb();
  const document = await db.query.adminDocuments.findFirst({
    where: eq(adminDocuments.id, id),
  });
  if (!document) return null;

  const chunkRows = await db
    .select()
    .from(adminDocumentChunks)
    .where(eq(adminDocumentChunks.documentId, id))
    .orderBy(asc(adminDocumentChunks.chunkIndex));

  if (chunkRows.length !== document.chunkCount) {
    throw new Error(`Missing chunks for document ${id}.`);
  }

  const bytes = decodeDocumentChunks(
    chunkRows.map((row) => row.dataBase64),
    document.size,
  );
  return { document, bytes };
}

export async function deleteAdminDocument(id: string): Promise<boolean> {
  const [deleted] = await getDb()
    .delete(adminDocuments)
    .where(eq(adminDocuments.id, id))
    .returning();
  return Boolean(deleted);
}
