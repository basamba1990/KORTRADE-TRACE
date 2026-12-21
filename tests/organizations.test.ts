import { describe, expect, it } from 'vitest';
import { organizationId, organizationInput } from '../src/lib/organizations';

describe('organizationInput', () => {
  it('normalizes country code and preserves an optional registration number', () => {
    expect(organizationInput.parse({ name: 'KORTRADE', countryCode: 'sn', registrationNumber: ' RC-001 ' })).toEqual({
      name: 'KORTRADE',
      countryCode: 'SN',
      registrationNumber: 'RC-001',
    });
  });

  it('rejects invalid country code', () => {
    expect(() => organizationInput.parse({ name: 'A', countryCode: 'S' })).toThrow();
  });
});

describe('organizationId', () => {
  it('accepts UUIDs and rejects arbitrary identifiers', () => {
    expect(organizationId.parse('00000000-0000-0000-0000-000000000000')).toBe('00000000-0000-0000-0000-000000000000');
    expect(() => organizationId.parse('not-a-uuid')).toThrow();
  });
});
