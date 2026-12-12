import type { Metadata } from "next";
import { listAdminDocuments } from "../../db/admin-documents";
import { isActiveSuperadmin, requireAppUser } from "../auth";
import { AdminDocumentsVault } from "./AdminDocumentsVault";
import { AdminPortal } from "./AdminPortal";

export const metadata: Metadata = {
  title: "Superadmin-Bereich | JNSW.DE",
  description: "Geschützter Superadmin-Zugang und Dokumententresor von JNSW.DE.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await requireAppUser();

  if (user && isActiveSuperadmin(user)) {
    const documents = await listAdminDocuments();
    return <AdminDocumentsVault initialDocuments={documents} userDisplayName={user.displayName} />;
  }

  return (
    <AdminPortal
      currentUser={
        user
          ? {
              displayName: user.displayName,
              role: user.role,
              status: user.status,
            }
          : null
      }
    />
  );
}
