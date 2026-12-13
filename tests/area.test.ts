import { describe, expect, it } from 'vitest';
import { requiredUnits, tileArea } from '../src/lib/area';

describe('area calculator', () => {
  it('parses tile dimensions in centimetres', () => {
    expect(tileArea('60x120')).toBe(0.72);
    expect(tileArea('80x260')).toBe(2.08);
    expect(tileArea('unknown')).toBeNull();
  });

  it('rounds up only after including waste', () => {
    expect(requiredUnits(10, 5, 0.72)).toBe(15);
    expect(requiredUnits(10, 5, 1.44)).toBe(8);
  });

  it('does not invent a box count without valid package coverage', () => {
    expect(requiredUnits(10, 5, null)).toBeNull();
    expect(requiredUnits(10, 5, 0)).toBeNull();
    expect(requiredUnits(-1, 5, 1.44)).toBeNull();
  });
});
