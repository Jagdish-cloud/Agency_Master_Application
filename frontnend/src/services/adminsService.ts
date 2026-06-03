import { apiRequest } from "@/services/apiClient";
import type { Admin } from "@/types/admin";

export type CreateAdminPayload = {
  name: string;
  email: string;
  number: string;
  designation: string;
  password: string;
};

export type UpdateAdminPayload = Partial<Omit<CreateAdminPayload, "password">> & {
  password?: string;
};

export function listAdmins(organizationId: string): Promise<{ items: Admin[] }> {
  return apiRequest<{ items: Admin[] }>(`/organizations/${organizationId}/admins`);
}

export function createAdmin(organizationId: string, payload: CreateAdminPayload): Promise<Admin> {
  return apiRequest<Admin>(`/organizations/${organizationId}/admins`, {
    method: "POST",
    body: payload,
  });
}

export function updateAdmin(id: string, payload: UpdateAdminPayload): Promise<Admin> {
  return apiRequest<Admin>(`/admins/${id}`, { method: "PATCH", body: payload });
}

export function deleteAdmin(id: string): Promise<void> {
  return apiRequest<void>(`/admins/${id}`, { method: "DELETE" });
}
