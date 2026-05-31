import { describe, expect, it } from 'vitest';
import { TripPreferencesSchema } from '../src/schemas/validation';

describe('TripPreferencesSchema', () => {
  it('accepts valid preferences', () => {
    const result = TripPreferencesSchema.safeParse({
      destination: 'Kyoto, Japan',
      origin: 'New Delhi',
      startDate: '2026-08-10',
      endDate: '2026-08-17',
      styles: ['culture', 'food'],
      pace: 'moderate',
      groupType: 'solo',
      accommodation: 'midrange',
      budgetUSD: 2000,
    });

    expect(result.success).toBe(true);
  });

  it('rejects empty destination', () => {
    const result = TripPreferencesSchema.safeParse({ destination: '' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid date format', () => {
    const result = TripPreferencesSchema.safeParse({ startDate: '10-08-2026' });
    expect(result.success).toBe(false);
  });

  it('rejects budget below minimum', () => {
    const result = TripPreferencesSchema.safeParse({ budgetUSD: 50 });
    expect(result.success).toBe(false);
  });
});
