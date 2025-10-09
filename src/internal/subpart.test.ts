import { describe, expect, it } from 'vitest';

import { subparts } from './subpart';

describe('subparts', () => {
  it('should split a simple IPv4 range into the correct subparts', () => {
    // 1.0.0.0 to 1.0.0.255, which is 1.0.0.0/24
    const start = 16777216n;
    const end = 16777471n;
    const version = 4;
    const result = subparts(start, end, version);
    expect(result).toEqual([{ start, end, version }]);
  });

  it('should split a non-CIDR-aligned IPv4 range correctly', () => {
    // 1.0.0.1 to 1.0.0.254
    const start = 16777217n;
    const end = 16777470n;
    const version = 4;
    const result = subparts(start, end, version);

    // This is a complex split, we expect multiple parts
    expect(result.length).toBeGreaterThan(1);

    const totalStart = result[0].start;
    const totalEnd = result[result.length - 1].end;
    expect(totalStart).toBe(start);
    expect(totalEnd).toBe(end);
  });

  it('should handle a single address range', () => {
    const start = 16777217n; // 1.0.0.1
    const end = 16777217n;
    const version = 4;
    const result = subparts(start, end, version);
    expect(result).toEqual([{ start, end, version }]);
  });

  it('should split a simple IPv6 range correctly', () => {
    // ::/127
    const start = 0n;
    const end = 1n;
    const version = 6;
    const result = subparts(start, end, version);
    expect(result).toEqual([{ start, end, version }]);
  });

  it('should split a complex IPv6 range', () => {
    // A range from f::1 to f::f
    const start = 32489n;
    const end = 32505n;
    const version = 6;
    const result = subparts(start, end, version);

    expect(result.length).toBeGreaterThan(1);

    const totalStart = result[0].start;
    const totalEnd = result[result.length - 1].end;
    expect(totalStart).toBe(start);
    expect(totalEnd).toBe(end);
  });
});
