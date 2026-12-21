ALTER TABLE organizations ADD COLUMN IF NOT EXISTS verification_status text NOT NULL DEFAULT 'PENDING' CHECK (verification_status IN ('PENDING', 'VERIFIED'));
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS registration_number text;
CREATE UNIQUE INDEX IF NOT EXISTS organizations_country_registration_uidx
  ON organizations(country_code, registration_number)
  WHERE registration_number IS NOT NULL;
