import { z } from 'zod';
import { getPool } from './db';

export const organizationInput = z.object({
  name: z.string().trim().min(2).max(200),
  countryCode: z.string().trim().regex(/^[A-Za-z]{2}$/).transform((v) => v.toUpperCase()),
});
export type Organization = { id: string; name: string; countryCode: string; createdAt: string };
export async function listOrganizations(): Promise<Organization[]> {
  const result = await getPool().query('SELECT id, name, country_code, created_at FROM organizations ORDER BY created_at DESC');
  return result.rows.map((r) => ({ id: r.id, name: r.name, countryCode: r.country_code, createdAt: r.created_at.toISOString() }));
}
export async function createOrganization(input: unknown) {
  const data = organizationInput.parse(input);
  const result = await getPool().query('INSERT INTO organizations (name, country_code) VALUES ($1, $2) RETURNING id, name, country_code, created_at', [data.name, data.countryCode]);
  const r = result.rows[0];
  return { id: r.id, name: r.name, countryCode: r.country_code, createdAt: r.created_at.toISOString() } satisfies Organization;
}
