import type { Pool } from "pg";

import type { OrganizationRow } from "../types/organization.js";
import type {
  CreateOrganizationInput,
  UpdateOrganizationInput,
} from "../validators/organization.schema.js";

const ORG_COLUMNS = `
  id,
  name,
  address,
  gst_number,
  is_unregistered,
  company_pan,
  company_mobile,
  company_email,
  created_at,
  updated_at
`;

export async function listOrganizations(
  pool: Pool,
  search: string,
  limit: number,
  offset: number,
): Promise<{ rows: OrganizationRow[]; total: number }> {
  const where = `WHERE ($1 = '' OR name ILIKE '%' || $1 || '%' OR company_email ILIKE '%' || $1 || '%')`;

  const dataResult = await pool.query<OrganizationRow>(
    `SELECT ${ORG_COLUMNS}
     FROM organizations
     ${where}
     ORDER BY created_at DESC
     LIMIT $2 OFFSET $3`,
    [search, limit, offset],
  );

  const countResult = await pool.query<{ total: string }>(
    `SELECT COUNT(*)::text AS total FROM organizations ${where}`,
    [search],
  );

  return {
    rows: dataResult.rows,
    total: Number(countResult.rows[0]?.total ?? 0),
  };
}

export async function findOrganizationById(
  pool: Pool,
  id: string,
): Promise<OrganizationRow | null> {
  const result = await pool.query<OrganizationRow>(
    `SELECT ${ORG_COLUMNS} FROM organizations WHERE id = $1 LIMIT 1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function insertOrganization(
  pool: Pool,
  input: CreateOrganizationInput,
): Promise<OrganizationRow> {
  const result = await pool.query<OrganizationRow>(
    `INSERT INTO organizations (
       name, address, gst_number, is_unregistered,
       company_pan, company_mobile, company_email
     ) VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING ${ORG_COLUMNS}`,
    [
      input.name,
      input.address,
      input.gstNumber,
      input.isUnregistered,
      input.companyPan,
      input.companyMobile,
      input.companyEmail,
    ],
  );
  return result.rows[0];
}

export async function updateOrganization(
  pool: Pool,
  id: string,
  input: UpdateOrganizationInput,
): Promise<OrganizationRow | null> {
  const setParts: string[] = [];
  const values: unknown[] = [];
  let i = 1;

  const map: Array<[keyof UpdateOrganizationInput, string]> = [
    ["name", "name"],
    ["address", "address"],
    ["gstNumber", "gst_number"],
    ["isUnregistered", "is_unregistered"],
    ["companyPan", "company_pan"],
    ["companyMobile", "company_mobile"],
    ["companyEmail", "company_email"],
  ];

  for (const [field, column] of map) {
    if (input[field] !== undefined) {
      setParts.push(`${column} = $${i}`);
      values.push(input[field]);
      i += 1;
    }
  }

  if (setParts.length === 0) {
    return findOrganizationById(pool, id);
  }

  setParts.push(`updated_at = NOW()`);
  values.push(id);

  const result = await pool.query<OrganizationRow>(
    `UPDATE organizations
     SET ${setParts.join(", ")}
     WHERE id = $${i}
     RETURNING ${ORG_COLUMNS}`,
    values,
  );

  return result.rows[0] ?? null;
}

export async function deleteOrganization(pool: Pool, id: string): Promise<boolean> {
  const result = await pool.query(`DELETE FROM organizations WHERE id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function countOrganizations(pool: Pool): Promise<number> {
  const result = await pool.query<{ total: string }>(`SELECT COUNT(*)::text AS total FROM organizations`);
  return Number(result.rows[0]?.total ?? 0);
}
