import type { Pool } from "pg";

import type { ContactRow } from "../types/contact.js";
import type { CreateContactInput, UpdateContactInput } from "../validators/contact.schema.js";

const CONTACT_COLUMNS = `
  id,
  organization_id,
  name,
  email,
  number,
  designation,
  created_at,
  updated_at
`;

export async function listContactsByOrganization(
  pool: Pool,
  organizationId: string,
): Promise<ContactRow[]> {
  const result = await pool.query<ContactRow>(
    `SELECT ${CONTACT_COLUMNS}
     FROM organization_contact_persons
     WHERE organization_id = $1
     ORDER BY created_at DESC`,
    [organizationId],
  );
  return result.rows;
}

export async function findContactById(pool: Pool, id: string): Promise<ContactRow | null> {
  const result = await pool.query<ContactRow>(
    `SELECT ${CONTACT_COLUMNS} FROM organization_contact_persons WHERE id = $1 LIMIT 1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function insertContact(
  pool: Pool,
  organizationId: string,
  input: CreateContactInput,
): Promise<ContactRow> {
  const result = await pool.query<ContactRow>(
    `INSERT INTO organization_contact_persons (
       organization_id, name, email, number, designation
     ) VALUES ($1, $2, $3, $4, $5)
     RETURNING ${CONTACT_COLUMNS}`,
    [organizationId, input.name, input.email, input.number, input.designation],
  );
  return result.rows[0];
}

export async function updateContact(
  pool: Pool,
  id: string,
  input: UpdateContactInput,
): Promise<ContactRow | null> {
  const setParts: string[] = [];
  const values: unknown[] = [];
  let i = 1;

  const map: Array<[keyof UpdateContactInput, string]> = [
    ["name", "name"],
    ["email", "email"],
    ["number", "number"],
    ["designation", "designation"],
  ];

  for (const [field, column] of map) {
    if (input[field] !== undefined) {
      setParts.push(`${column} = $${i}`);
      values.push(input[field]);
      i += 1;
    }
  }

  if (setParts.length === 0) {
    return findContactById(pool, id);
  }

  setParts.push(`updated_at = NOW()`);
  values.push(id);

  const result = await pool.query<ContactRow>(
    `UPDATE organization_contact_persons
     SET ${setParts.join(", ")}
     WHERE id = $${i}
     RETURNING ${CONTACT_COLUMNS}`,
    values,
  );

  return result.rows[0] ?? null;
}

export async function deleteContact(pool: Pool, id: string): Promise<boolean> {
  const result = await pool.query(`DELETE FROM organization_contact_persons WHERE id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function countContacts(pool: Pool): Promise<number> {
  const result = await pool.query<{ total: string }>(
    `SELECT COUNT(*)::text AS total FROM organization_contact_persons`,
  );
  return Number(result.rows[0]?.total ?? 0);
}
