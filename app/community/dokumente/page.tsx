import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { listAdminDocuments } from "../../../db/admin-documents";
import { requireActiveSuperadmin } from "../../auth";
import { AdminDocumentsVault } from "./AdminDocumentsVault";

export const metadata: Metadata = {
  title: "Vertrauliche Dokumente | JNSW.DE",
  description: "Geschützter Superadmin-Dokumentenbereich von JNSW.DE.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDocumentsPage() {
  const user = await requireActiveSuperadmin();
  if (!user) redirect("/community");

  const documents = await listAdminDocuments();
  return <AdminDocumentsVault initialDocuments={documents} userDisplayName={user.displayName} />;
}
