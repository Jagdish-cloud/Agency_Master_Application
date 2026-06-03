import { apiRequest } from "@/services/apiClient";
import type {
  Organization,
  OrganizationDetail,
  OrganizationListResponse,
} from "@/types/organization";

export type CreateOrganizationPayload = {
  name: string;
  address: string;
  gstNumber: string | null;
  isUnregistered: boolean;
  companyPan: string;
  companyMobile: string;
  companyEmail: string;
};

export type UpdateOrganizationPayload = Partial<CreateOrganizationPayload>;

export function listOrganizations(params: {
  search?: string;
  page?: number;
  pageSize?: number;
}): Promise<OrganizationListResponse> {
  return apiRequest<OrganizationListResponse>("/organizations", {
    query: {
      search: params.search ?? "",
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 20,
    },
  });
}

export function getOrganization(id: string): Promise<OrganizationDetail> {
  return apiRequest<OrganizationDetail>(`/organizations/${id}`);
}

export function createOrganization(payload: CreateOrganizationPayload): Promise<Organization> {
  return apiRequest<Organization>("/organizations", { method: "POST", body: payload });
}

export function updateOrganization(
  id: string,
  payload: UpdateOrganizationPayload,
): Promise<Organization> {
  return apiRequest<Organization>(`/organizations/${id}`, { method: "PATCH", body: payload });
}

export function deleteOrganization(id: string): Promise<void> {
  return apiRequest<void>(`/organizations/${id}`, { method: "DELETE" });
}
