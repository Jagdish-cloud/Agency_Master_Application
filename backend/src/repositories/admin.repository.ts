import type { Pool } from "pg";

import type { AdminRow } from "../types/admin.js";
import type { UpdateAdminInput } from "../validators/admin.schema.js";

const ADMIN_COLUMNS = `
  id,
  organization_id,
  name,
  email,
  number,
  designation,
  created_at,
  updated_at
`;

export async function listAdminsByOrganization(
  pool: Pool,
  organizationId: string,
): Promise<AdminRow[]> {
  const result = await pool.query<AdminRow>(
    `SELECT ${ADMIN_COLUMNS}
     FROM organization_admins
     WHERE organization_id = $1
     ORDER BY created_at DESC`,
    [organizationId],
  );
  return result.rows;
}

export async function findAdminById(pool: Pool, id: string): Promise<AdminRow | null> {
  const result = await pool.query<AdminRow>(
    `SELECT ${ADMIN_COLUMNS} FROM organization_admins WHERE id = $1 LIMIT 1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function insertAdmin(
  pool: Pool,
  organizationId: string,
  data: {
    name: string;
    email: string;
    number: string;
    designation: string;
    passwordHash: string;
  },
): Promise<AdminRow> {
  const result = await pool.query<AdminRow>(
    `INSERT INTO organization_admins (
       organization_id, name, email, number, designation, password_hash
     ) VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${ADMIN_COLUMNS}`,
    [organizationId, data.name, data.email, data.number, data.designation, data.passwordHash],
  );
  return result.rows[0];
}

export async function updateAdmin(
  pool: Pool,
  id: string,
  input: Omit<UpdateAdminInput, "password"> & { passwordHash?: string },
): Promise<AdminRow | null> {
  const setParts: string[] = [];
  const values: unknown[] = [];
  let i = 1;

  const map: Array<[keyof typeof input, string]> = [
    ["name", "name"],
    ["email", "email"],
    ["number", "number"],
    ["designation", "designation"],
    ["passwordHash", "password_hash"],
  ];

  for (const [field, column] of map) {
    if (input[field] !== undefined) {
      setParts.push(`${column} = $${i}`);
      values.push(input[field]);
      i += 1;
    }
  }

  if (setParts.length === 0) {
    return findAdminById(pool, id);
  }

  setParts.push(`updated_at = NOW()`);
  values.push(id);

  const result = await pool.query<AdminRow>(
    `UPDATE organization_admins
     SET ${setParts.join(", ")}
     WHERE id = $${i}
     RETURNING ${ADMIN_COLUMNS}`,
    values,
  );

  return result.rows[0] ?? null;
}

export async function deleteAdmin(pool: Pool, id: string): Promise<boolean> {
  const result = await pool.query(`DELETE FROM organization_admins WHERE id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function countAdmins(pool: Pool): Promise<number> {
  const result = await pool.query<{ total: string }>(
    `SELECT COUNT(*)::text AS total FROM organization_admins`,
  );
  return Number(result.rows[0]?.total ?? 0);
}
