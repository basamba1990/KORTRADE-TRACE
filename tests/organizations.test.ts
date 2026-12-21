import { describe, expect, it } from 'vitest';
import { organizationInput } from '../src/lib/organizations';
describe('organizationInput', () => { it('normalizes country code', () => expect(organizationInput.parse({name:'KORTRADE', countryCode:'sn'}).countryCode).toBe('SN')); it('rejects invalid country code', () => expect(() => organizationInput.parse({name:'A', countryCode:'S'})).toThrow()); });
