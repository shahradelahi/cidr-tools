import { describe, expect, it } from 'vitest';

import { merge } from './merge';

// Helper to sort CIDRs for comparison, ensuring consistent test results.
const sortCidrs = (cidrs: string[]) =>
  cidrs.sort((a, b) => {
    // A simple string sort is not sufficient for IPs.
    // This is a basic sort, for more complex cases a proper IP sort would be needed.
    const [ipA, prefixA] = a.split('/');
    const [ipB, prefixB] = b.split('/');

    if (ipA !== ipB) {
      return ipA.localeCompare(ipB);
    }
    return (parseInt(prefixA, 10) || 0) - (parseInt(prefixB, 10) || 0);
  });

describe('merge', () => {
  it('should merge adjacent CIDRs', () => {
    const cidrs = ['1.0.0.0/24', '1.0.1.0/24'];
    const expected = ['1.0.0.0/23'];
    expect(sortCidrs(merge(cidrs))).toEqual(sortCidrs(expected));
  });

  it('should handle an empty array', () => {
    expect(merge([])).toEqual([]);
  });

  it('should handle a single CIDR', () => {
    const cidrs = ['192.168.1.0/24'];
    expect(merge(cidrs)).toEqual(cidrs);
  });

  it('should merge overlapping CIDRs', () => {
    const cidrs = ['10.0.0.0/8', '10.0.0.0/16'];
    const expected = ['10.0.0.0/8'];
    expect(sortCidrs(merge(cidrs))).toEqual(sortCidrs(expected));
  });

  it('should handle complex IPv4 merges', () => {
    const cidrs = ['0.0.1.0/24', '0.0.2.0/24', '0.0.3.0/24', '0.0.4.0/24'];
    const expected = ['0.0.1.0/24', '0.0.2.0/23', '0.0.4.0/24'];
    expect(sortCidrs(merge(cidrs))).toEqual(sortCidrs(expected));
  });

  it('should handle IPv6 CIDRs', () => {
    const cidrs = ['::0/128', '::1/128'];
    const expected = ['::/127'];
    expect(sortCidrs(merge(cidrs))).toEqual(sortCidrs(expected));
  });

  it('should handle complex IPv6 merges', () => {
    const cidrs = ['::2:0:0/128', '::1:0:0/128', '::2:0:1/128'];
    const expected = ['::1:0:0/128', '::2:0:0/127'];
    expect(sortCidrs(merge(cidrs))).toEqual(sortCidrs(expected));
  });

  it('should not merge non-adjacent CIDRs', () => {
    const cidrs = ['1.0.0.0/24', '2.0.0.0/24'];
    const expected = ['1.0.0.0/24', '2.0.0.0/24'];
    expect(sortCidrs(merge(cidrs))).toEqual(sortCidrs(expected));
  });

  it('should handle a mix of IPv4 and IPv6', () => {
    const cidrs = ['1.0.0.0/24', '::/127', '::2/128', '::3/128'];
    const expected = ['1.0.0.0/24', '::/126'];
    expect(sortCidrs(merge(cidrs))).toEqual(sortCidrs(expected));
  });

  it('should be compatible with fast-cidr-tools', () => {
    const cidrs = ['0.0.175.0/24', '0.0.176.0/21', '0.0.184.0/21', '0.0.192.0/24'];
    const expected = ['0.0.175.0/24', '0.0.176.0/20', '0.0.192.0/24'];
    expect(sortCidrs(merge(cidrs))).toEqual(sortCidrs(expected));
  });

  it('should respect the sort option', () => {
    const cidrs = ['2.0.0.0/24', '1.0.0.0/24'];
    const result = merge(cidrs, true);
    expect(result).toEqual(['1.0.0.0/24', '2.0.0.0/24']);
  });
});
