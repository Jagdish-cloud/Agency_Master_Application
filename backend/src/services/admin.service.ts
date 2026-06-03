import { pool } from "../db/pool.js";
import {
  countAdmins,
  deleteAdmin,
  findAdminById,
  insertAdmin,
  listAdminsByOrganization,
  updateAdmin,
} from "../repositories/admin.repository.js";
import { findOrganizationById } from "../repositories/organization.repository.js";
import { toAdminDto, type AdminDto } from "../types/admin.js";
import { HttpError } from "../utils/httpError.js";
import { hashPassword } from "../utils/password.js";
import type { CreateAdminInput, UpdateAdminInput } from "../validators/admin.schema.js";

export async function listAdminsService(organizationId: string): Promise<AdminDto[]> {
  const org = await findOrganizationById(pool, organizationId);
  if (!org) {
    throw new HttpError(404, "Organization not found.");
  }
  const rows = await listAdminsByOrganization(pool, organizationId);
  return rows.map(toAdminDto);
}

export async function createAdminService(
  organizationId: string,
  input: CreateAdminInput,
): Promise<AdminDto> {
  const org = await findOrganizationById(pool, organizationId);
  if (!org) {
    throw new HttpError(404, "Organization not found.");
  }

  const passwordHash = await hashPassword(input.password);

  try {
    const row = await insertAdmin(pool, organizationId, {
      name: input.name,
      email: input.email,
      number: input.number,
      designation: input.designation,
      passwordHash,
    });
    return toAdminDto(row);
  } catch (error) {
    const dbError = error as { code?: string; constraint?: string } | undefined;
    if (
      dbError?.code === "23505" &&
      (dbError.constraint === "organization_admins_email_lower_unique" ||
        dbError.constraint === "organization_admins_org_email_unique")
    ) {
      throw new HttpError(409, "This admin email is already registered.");
    }
    throw error;
  }
}

export async function updateAdminService(
  id: string,
  input: UpdateAdminInput,
): Promise<AdminDto> {
  const existing = await findAdminById(pool, id);
  if (!existing) {
    throw new HttpError(404, "Admin not found.");
  }

  const { password, ...rest } = input;
  const passwordHash = password ? await hashPassword(password) : undefined;

  try {
    const row = await updateAdmin(pool, id, { ...rest, passwordHash });
    if (!row) {
      throw new HttpError(404, "Admin not found.");
    }
    return toAdminDto(row);
  } catch (error) {
    const dbError = error as { code?: string; constraint?: string } | undefined;
    if (
      dbError?.code === "23505" &&
      (dbError.constraint === "organization_admins_email_lower_unique" ||
        dbError.constraint === "organization_admins_org_email_unique")
    ) {
      throw new HttpError(409, "This admin email is already registered.");
    }
    throw error;
  }
}

export async function deleteAdminService(id: string): Promise<void> {
  const ok = await deleteAdmin(pool, id);
  if (!ok) {
    throw new HttpError(404, "Admin not found.");
  }
}

export async function countAdminsService(): Promise<number> {
  return countAdmins(pool);
}
