export const adminDocumentCategories = ["businessplan", "recht", "finanzen", "sonstiges"] as const;
export type AdminDocumentCategory = (typeof adminDocumentCategories)[number];

export const maxAdminDocumentSize = 10 * 1024 * 1024;
// Divisible by 3 so base64 chunks stay cleanly aligned and well below D1 row limits.
export const adminDocumentChunkBytes = 180 * 1024;

export function isPdfMagicHeader(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 5 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}

export function sanitizePdfFileName(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[\\/:*?"<>|\r\n]+/g, "_")
    .replace(/\s+/g, "-")
    .slice(0, 160);
  if (!cleaned) return "dokument.pdf";
  return cleaned.toLowerCase().endsWith(".pdf") ? cleaned : `${cleaned}.pdf`;
}

export function bytesToBase64(bytes: Uint8Array): string {
  const parts: string[] = [];
  const blockSize = 0x4000;
  for (let offset = 0; offset < bytes.length; offset += blockSize) {
    const slice = bytes.subarray(offset, offset + blockSize);
    parts.push(String.fromCharCode(...slice));
  }
  return btoa(parts.join(""));
}

export function base64ToBytes(encoded: string): Uint8Array {
  const binary = atob(encoded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export function encodeDocumentChunks(
  bytes: Uint8Array,
  chunkSize = adminDocumentChunkBytes,
): string[] {
  if (bytes.length === 0) return [];
  const chunks: string[] = [];
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    chunks.push(bytesToBase64(bytes.subarray(offset, offset + chunkSize)));
  }
  return chunks;
}

export function decodeDocumentChunks(chunks: string[], expectedSize?: number): Uint8Array {
  const decoded = chunks.map(base64ToBytes);
  const total = decoded.reduce((sum, part) => sum + part.length, 0);
  if (expectedSize !== undefined && total !== expectedSize) {
    throw new Error(`Corrupted document chunk length (${total} != ${expectedSize}).`);
  }
  const combined = new Uint8Array(total);
  let offset = 0;
  for (const part of decoded) {
    combined.set(part, offset);
    offset += part.length;
  }
  return combined;
}

export async function computeSha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new Uint8Array(bytes));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
