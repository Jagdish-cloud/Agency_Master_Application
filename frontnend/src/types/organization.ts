import type { Admin } from "./admin";
import type { Contact } from "./contact";

export type Organization = {
  id: string;
  name: string;
  address: string;
  gstNumber: string | null;
  isUnregistered: boolean;
  companyPan: string;
  companyMobile: string;
  companyEmail: string;
  createdAt: string;
  updatedAt: string;
};

export type OrganizationDetail = Organization & {
  admins: Admin[];
  contacts: Contact[];
};

export type OrganizationListResponse = {
  items: Organization[];
  total: number;
  page: number;
  pageSize: number;
};
