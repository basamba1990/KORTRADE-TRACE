import { z } from 'zod';
import { getPool } from './db';

export const organizationInput = z.object({
  name: z.string().trim().min(2).max(200),
  countryCode: z.string().trim().regex(/^[A-Za-z]{2}$/).transform((v) => v.toUpperCase()),
  registrationNumber: z.string().trim().min(1).max(100).optional(),
});

export const organizationId = z.string().uuid();

export type Organization = {
  id: string;
  name: string;
  countryCode: string;
  registrationNumber: string | null;
  verificationStatus: 'PENDING' | 'VERIFIED';
  createdAt: string;
};

type OrganizationRow = {
  id: string;
  name: string;
  country_code: string;
  registration_number: string | null;
  verification_status: 'PENDING' | 'VERIFIED';
  created_at: Date;
};

function mapRow(row: OrganizationRow): Organization {
  return {
    id: row.id,
    name: row.name,
    countryCode: row.country_code,
    registrationNumber: row.registration_number,
    verificationStatus: row.verification_status,
    createdAt: row.created_at.toISOString(),
  };
}

const organizationColumns = 'id, name, country_code, registration_number, verification_status, created_at';

export async function listOrganizations(): Promise<Organization[]> {
  const result = await getPool().query(`SELECT ${organizationColumns} FROM organizations ORDER BY created_at DESC`);
  return result.rows.map(mapRow);
}

export async function getOrganization(id: string): Promise<Organization | null> {
  const parsedId = organizationId.parse(id);
  const result = await getPool().query(`SELECT ${organizationColumns} FROM organizations WHERE id = $1`, [parsedId]);
  return result.rows[0] ? mapRow(result.rows[0]) : null;
}

export async function createOrganization(input: unknown): Promise<Organization> {
  const data = organizationInput.parse(input);
  const result = await getPool().query(
    `INSERT INTO organizations (name, country_code, registration_number)
     VALUES ($1, $2, $3)
     RETURNING ${organizationColumns}`,
    [data.name, data.countryCode, data.registrationNumber ?? null],
  );
  return mapRow(result.rows[0]);
}

export async function updateOrganization(id: string, input: unknown): Promise<Organization | null> {
  const parsedId = organizationId.parse(id);
  const data = organizationInput.parse(input);
  const result = await getPool().query(
    `UPDATE organizations
     SET name = $1, country_code = $2, registration_number = $3
     WHERE id = $4
     RETURNING ${organizationColumns}`,
    [data.name, data.countryCode, data.registrationNumber ?? null, parsedId],
  );
  return result.rows[0] ? mapRow(result.rows[0]) : null;
}
