export type AdminRow = {
  id: string;
  organization_id: string;
  name: string;
  email: string;
  number: string;
  designation: string;
  created_at: string;
  updated_at: string;
};

export type AdminDto = {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  number: string;
  designation: string;
  createdAt: string;
  updatedAt: string;
};

export function toAdminDto(row: AdminRow): AdminDto {
  return {
    id: row.id,
    organizationId: row.organization_id,
    name: row.name,
    email: row.email,
    number: row.number,
    designation: row.designation,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
