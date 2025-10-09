import { describe, expect, it } from 'vitest';

import { exclude } from './exclude';

// Helper to sort CIDRs for comparison
const sortCidrs = (cidrs: string[]) => cidrs.sort();

describe('exclude', () => {
  it('should exclude a smaller network from a larger one', () => {
    const base = ['1.0.0.0/23'];
    const toExclude = ['1.0.1.0/24'];
    const expected = ['1.0.0.0/24'];
    expect(sortCidrs(exclude(base, toExclude))).toEqual(sortCidrs(expected));
  });

  it('should return an empty array when excluding a larger or equal network', () => {
    const base = ['1.0.0.0/24'];
    const toExclude = ['1.0.0.0/16'];
    const expected: string[] = [];
    expect(sortCidrs(exclude(base, toExclude))).toEqual(sortCidrs(expected));
  });

  it('should handle IPv6', () => {
    const base = ['::/127'];
    const toExclude = ['::1/128'];
    const expected = ['::/128'];
    expect(sortCidrs(exclude(base, toExclude))).toEqual(sortCidrs(expected));
  });

  it('should handle multiple exclusions', () => {
    const base = ['0.0.0.0/30'];
    const toExclude = ['0.0.0.1/32', '0.0.0.2/32'];
    const expected = ['0.0.0.0/32', '0.0.0.3/32'];
    expect(sortCidrs(exclude(base, toExclude))).toEqual(sortCidrs(expected));
  });

  it('should handle excluding from multiple base networks', () => {
    const base = ['10.0.0.0/24', '10.0.1.0/24'];
    const toExclude = ['10.0.0.128/25'];
    const expected = ['10.0.0.0/25', '10.0.1.0/24'];
    expect(sortCidrs(exclude(base, toExclude))).toEqual(sortCidrs(expected));
  });

  it('should handle a mix of IPv4 and IPv6', () => {
    const base = ['1.0.0.0/24', '::/127'];
    const toExclude = ['::1/128'];
    const expected = ['1.0.0.0/24', '::/128'];
    expect(sortCidrs(exclude(base, toExclude))).toEqual(sortCidrs(expected));
  });

  it('should be compatible with fast-cidr-tools for complex cases', () => {
    const base = ['10.11.0.0/16'];
    const toExclude = ['10.11.70.0/24'];
    const expected = [
      '10.11.0.0/18',
      '10.11.128.0/17',
      '10.11.64.0/22',
      '10.11.68.0/23',
      '10.11.71.0/24',
      '10.11.72.0/21',
      '10.11.80.0/20',
      '10.11.96.0/19',
    ];
    expect(sortCidrs(exclude(base, toExclude))).toEqual(sortCidrs(expected));
  });

  it('should respect the sort option', () => {
    const base = ['1.0.0.0/24', '3.0.0.0/24'];
    const toExclude = ['2.0.0.0/24']; // No overlap
    const result = exclude(base, toExclude, true);
    expect(result).toEqual(['1.0.0.0/24', '3.0.0.0/24']); // Should remain sorted
  });
});
