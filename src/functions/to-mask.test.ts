import { describe, expect, it } from 'vitest';

import { toMask } from './to-mask';

describe('toMask', () => {
  it('should create a mask from an IPv4 CIDR', () => {
    const cidr = '192.168.1.0/24';
    const expected = '255.255.255.0';
    expect(toMask(cidr)).toBe(expected);
  });

  it('should create a mask from an IPv6 CIDR', () => {
    const cidr = '2001:db8:dead:beef::/64';
    const expected = 'ffff:ffff:ffff:ffff::';
    expect(toMask(cidr)).toBe(expected);
  });

  it('should handle a /32 IPv4 CIDR', () => {
    const cidr = '1.2.3.4/32';
    const expected = '255.255.255.255';
    expect(toMask(cidr)).toBe(expected);
  });

  it('should handle a /128 IPv6 CIDR', () => {
    const cidr = '::1/128';
    const expected = 'ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff';
    expect(toMask(cidr)).toBe(expected);
  });

  it('should handle non-byte-aligned IPv4 CIDRs', () => {
    const cidr = '10.0.0.0/25';
    const expected = '255.255.255.128';
    expect(toMask(cidr)).toBe(expected);
  });

  it('should handle a CIDR without a prefix (IPv4)', () => {
    const cidr = '192.168.1.1';
    const expected = '255.255.255.255';
    expect(toMask(cidr)).toBe(expected);
  });

  it('should handle a CIDR without a prefix (IPv6)', () => {
    const cidr = '::1';
    const expected = 'ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff';
    expect(toMask(cidr)).toBe(expected);
  });
});
