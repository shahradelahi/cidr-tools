import { describe, expect, it } from 'vitest';

import { fromMask } from './from-mask';

describe('fromMask', () => {
  it('should create a CIDR from an IPv4 address and mask', () => {
    const ip = '192.168.1.1';
    const mask = '255.255.255.0';
    const expected = '192.168.1.0/24';
    expect(fromMask(ip, mask)).toBe(expected);
  });

  it('should create a CIDR from an IPv6 address and mask', () => {
    const ip = '2001:db8:dead:beef::1';
    const mask = 'ffff:ffff:ffff:ffff::';
    const expected = '2001:db8:dead:beef::/64';
    expect(fromMask(ip, mask)).toBe(expected);
  });

  it('should handle a /32 IPv4 mask', () => {
    const ip = '1.2.3.4';
    const mask = '255.255.255.255';
    const expected = '1.2.3.4/32';
    expect(fromMask(ip, mask)).toBe(expected);
  });

  it('should handle a /128 IPv6 mask', () => {
    const ip = '::1';
    const mask = 'ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff';
    const expected = '::1/128';
    expect(fromMask(ip, mask)).toBe(expected);
  });

  it('should handle non-byte-aligned IPv4 masks', () => {
    const ip = '10.0.0.1';
    const mask = '255.255.255.128'; // /25
    const expected = '10.0.0.0/25';
    expect(fromMask(ip, mask)).toBe(expected);
  });
});
