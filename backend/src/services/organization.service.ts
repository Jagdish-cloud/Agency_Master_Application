import { pool } from "../db/pool.js";
import {
  countOrganizations,
  deleteOrganization,
  findOrganizationById,
  insertOrganization,
  listOrganizations,
  updateOrganization,
} from "../repositories/organization.repository.js";
import { listAdminsByOrganization } from "../repositories/admin.repository.js";
import { listContactsByOrganization } from "../repositories/contact.repository.js";
import { toAdminDto } from "../types/admin.js";
import { toContactDto } from "../types/contact.js";
import { toOrganizationDto, type OrganizationDto } from "../types/organization.js";
import { HttpError } from "../utils/httpError.js";
import type {
  CreateOrganizationInput,
  UpdateOrganizationInput,
} from "../validators/organization.schema.js";

export type OrganizationDetail = OrganizationDto & {
  admins: ReturnType<typeof toAdminDto>[];
  contacts: ReturnType<typeof toContactDto>[];
};

export async function listOrganizationsService(
  search: string,
  page: number,
  pageSize: number,
): Promise<{ items: OrganizationDto[]; total: number; page: number; pageSize: number }> {
  const { rows, total } = await listOrganizations(pool, search, pageSize, (page - 1) * pageSize);
  return {
    items: rows.map(toOrganizationDto),
    total,
    page,
    pageSize,
  };
}

export async function getOrganizationDetailService(id: string): Promise<OrganizationDetail> {
  const row = await findOrganizationById(pool, id);
  if (!row) {
    throw new HttpError(404, "Organization not found.");
  }

  const [adminRows, contactRows] = await Promise.all([
    listAdminsByOrganization(pool, id),
    listContactsByOrganization(pool, id),
  ]);

  return {
    ...toOrganizationDto(row),
    admins: adminRows.map(toAdminDto),
    contacts: contactRows.map(toContactDto),
  };
}

export async function createOrganizationService(
  input: CreateOrganizationInput,
): Promise<OrganizationDto> {
  const row = await insertOrganization(pool, input);
  return toOrganizationDto(row);
}

export async function updateOrganizationService(
  id: string,
  input: UpdateOrganizationInput,
): Promise<OrganizationDto> {
  const existing = await findOrganizationById(pool, id);
  if (!existing) {
    throw new HttpError(404, "Organization not found.");
  }

  const merged: UpdateOrganizationInput = { ...input };
  if (merged.isUnregistered === undefined && merged.gstNumber !== undefined) {
    merged.isUnregistered = existing.is_unregistered;
  }
  if (merged.gstNumber === undefined && merged.isUnregistered !== undefined) {
    merged.gstNumber = existing.gst_number;
  }

  const updated = await updateOrganization(pool, id, merged);
  if (!updated) {
    throw new HttpError(404, "Organization not found.");
  }
  return toOrganizationDto(updated);
}

export async function deleteOrganizationService(id: string): Promise<void> {
  const ok = await deleteOrganization(pool, id);
  if (!ok) {
    throw new HttpError(404, "Organization not found.");
  }
}

export async function countOrganizationsService(): Promise<number> {
  return countOrganizations(pool);
}
