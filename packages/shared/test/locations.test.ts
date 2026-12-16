import { describe, expect, it } from 'vitest';
import { DISTRICTS_BY_STATE, INDIAN_STATES } from '../src/locations';

describe('Indian states and districts', () => {
  it('covers all 28 states and 8 union territories', () => {
    expect(INDIAN_STATES).toHaveLength(36);
    expect(INDIAN_STATES).toEqual([...INDIAN_STATES].sort());
  });
  it('lists districts without blanks or duplicates', () => {
    for (const [state, districts] of Object.entries(DISTRICTS_BY_STATE)) {
      expect(districts.length, state).toBeGreaterThan(0);
      expect(
        districts.every((d) => d.length > 1),
        state,
      ).toBe(true);
      expect(new Set(districts).size, state).toBe(districts.length);
    }
    expect(DISTRICTS_BY_STATE['Tamil Nadu']).toHaveLength(38);
    expect(DISTRICTS_BY_STATE.Puducherry).toHaveLength(4);
    expect(DISTRICTS_BY_STATE.Kerala).toHaveLength(14);
  });
});
