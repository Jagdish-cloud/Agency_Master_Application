import { pool } from "../db/pool.js";
import {
  countContacts,
  deleteContact,
  findContactById,
  insertContact,
  listContactsByOrganization,
  updateContact,
} from "../repositories/contact.repository.js";
import { findOrganizationById } from "../repositories/organization.repository.js";
import { toContactDto, type ContactDto } from "../types/contact.js";
import { HttpError } from "../utils/httpError.js";
import type { CreateContactInput, UpdateContactInput } from "../validators/contact.schema.js";

export async function listContactsService(organizationId: string): Promise<ContactDto[]> {
  const org = await findOrganizationById(pool, organizationId);
  if (!org) {
    throw new HttpError(404, "Organization not found.");
  }
  const rows = await listContactsByOrganization(pool, organizationId);
  return rows.map(toContactDto);
}

export async function createContactService(
  organizationId: string,
  input: CreateContactInput,
): Promise<ContactDto> {
  const org = await findOrganizationById(pool, organizationId);
  if (!org) {
    throw new HttpError(404, "Organization not found.");
  }
  const row = await insertContact(pool, organizationId, input);
  return toContactDto(row);
}

export async function updateContactService(
  id: string,
  input: UpdateContactInput,
): Promise<ContactDto> {
  const existing = await findContactById(pool, id);
  if (!existing) {
    throw new HttpError(404, "Contact not found.");
  }
  const row = await updateContact(pool, id, input);
  if (!row) {
    throw new HttpError(404, "Contact not found.");
  }
  return toContactDto(row);
}

export async function deleteContactService(id: string): Promise<void> {
  const ok = await deleteContact(pool, id);
  if (!ok) {
    throw new HttpError(404, "Contact not found.");
  }
}

export async function countContactsService(): Promise<number> {
  return countContacts(pool);
}
