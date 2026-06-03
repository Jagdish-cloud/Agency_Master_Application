export type OrganizationRow = {
  id: string;
  name: string;
  address: string;
  gst_number: string | null;
  is_unregistered: boolean;
  company_pan: string;
  company_mobile: string;
  company_email: string;
  created_at: string;
  updated_at: string;
};

export type OrganizationDto = {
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

export function toOrganizationDto(row: OrganizationRow): OrganizationDto {
  return {
    id: row.id,
    name: row.name,
    address: row.address,
    gstNumber: row.gst_number,
    isUnregistered: row.is_unregistered,
    companyPan: row.company_pan,
    companyMobile: row.company_mobile,
    companyEmail: row.company_email,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
