import { describe, expect, it } from 'vitest';

import { sort } from './sort';

describe('sort', () => {
  it('should sort an array of IPv4 CIDRs', () => {
    const cidrs = ['10.0.0.0/8', '192.168.1.0/24', '172.16.0.0/12'];
    const expected = ['10.0.0.0/8', '172.16.0.0/12', '192.168.1.0/24'];
    expect(sort(cidrs)).toEqual(expected);
  });

  it('should sort an array of IPv6 CIDRs', () => {
    const cidrs = ['2001:db8::/32', '::1/128', 'fc00::/7'];
    const expected = ['::1/128', '2001:db8::/32', 'fc00::/7'];
    expect(sort(cidrs)).toEqual(expected);
  });

  it('should sort a mixed array of IPv4 and IPv6 CIDRs', () => {
    const cidrs = ['2001:db8::/32', '192.168.1.0/24', '::1/128', '10.0.0.0/8'];
    const expected = ['10.0.0.0/8', '192.168.1.0/24', '::1/128', '2001:db8::/32'];
    expect(sort(cidrs)).toEqual(expected);
  });

  it('should handle an empty array', () => {
    expect(sort([])).toEqual([]);
  });

  it('should handle an array with a single element', () => {
    const cidrs = ['192.168.1.0/24'];
    expect(sort(cidrs)).toEqual(cidrs);
  });

  it('should correctly sort CIDRs with the same base address but different prefixes', () => {
    const cidrs = ['192.168.1.0/24', '192.168.1.0/16'];
    const expected = ['192.168.1.0/16', '192.168.1.0/24'];
    expect(sort(cidrs)).toEqual(expected);
  });
});
