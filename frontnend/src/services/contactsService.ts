import { apiRequest } from "@/services/apiClient";
import type { Contact } from "@/types/contact";

export type CreateContactPayload = {
  name: string;
  email: string;
  number: string;
  designation: string;
};

export type UpdateContactPayload = Partial<CreateContactPayload>;

export function listContacts(organizationId: string): Promise<{ items: Contact[] }> {
  return apiRequest<{ items: Contact[] }>(`/organizations/${organizationId}/contacts`);
}

export function createContact(organizationId: string, payload: CreateContactPayload): Promise<Contact> {
  return apiRequest<Contact>(`/organizations/${organizationId}/contacts`, {
    method: "POST",
    body: payload,
  });
}

export function updateContact(id: string, payload: UpdateContactPayload): Promise<Contact> {
  return apiRequest<Contact>(`/contacts/${id}`, { method: "PATCH", body: payload });
}

export function deleteContact(id: string): Promise<void> {
  return apiRequest<void>(`/contacts/${id}`, { method: "DELETE" });
}
