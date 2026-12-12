import {
  activeAdminCount,
  activeSuperadminCount,
  findUserById,
  updateUserAccess,
  type UserRole,
  type UserStatus,
} from "../../../../../db/users";
import { isActiveAdmin, isActiveSuperadmin, publicUser, requireAppUser } from "../../../../auth";
import { isSameOrigin } from "../../../../request-security";
const roles: UserRole[] = ["superadmin", "admin", "member"],
  statuses: UserStatus[] = ["active", "suspended"];
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return Response.json({ error: "Invalid origin" }, { status: 403 });
  const actor = await requireAppUser();
  if (!actor) return Response.json({ error: "Authentication required" }, { status: 401 });
  if (!isActiveAdmin(actor))
    return Response.json({ error: "Administrator access required" }, { status: 403 });
  const body = (await request.json().catch(() => null)) as {
    role?: unknown;
    status?: unknown;
  } | null;
  const changes: { role?: UserRole; status?: UserStatus } = {};
  if (typeof body?.role === "string" && roles.includes(body.role as UserRole))
    changes.role = body.role as UserRole;
  if (typeof body?.status === "string" && statuses.includes(body.status as UserStatus))
    changes.status = body.status as UserStatus;
  if (!changes.role && !changes.status)
    return Response.json({ error: "Provide a valid role or status" }, { status: 400 });
  const { id } = await params;
  const target = await findUserById(id);
  if (!target) return Response.json({ error: "User not found" }, { status: 404 });
  if ((target.role === "superadmin" || changes.role === "superadmin") && !isActiveSuperadmin(actor))
    return Response.json({ error: "Superadmin access required" }, { status: 403 });
  if (
    id === actor.id &&
    target.role === "superadmin" &&
    ((changes.role !== undefined && changes.role !== "superadmin") ||
      changes.status === "suspended") &&
    (await activeSuperadminCount()) <= 1
  )
    return Response.json(
      { error: "The last active superadmin cannot remove their own access" },
      { status: 409 },
    );
  if (
    id === actor.id &&
    (changes.role === "member" || changes.status === "suspended") &&
    (await activeAdminCount()) <= 1
  )
    return Response.json(
      { error: "The last active administrator cannot remove their own access" },
      { status: 409 },
    );
  const user = await updateUserAccess(id, changes);
  return user
    ? Response.json({ user: publicUser(user) })
    : Response.json({ error: "User not found" }, { status: 404 });
}
