import { describe, expect, it } from 'vitest';

import { toRange } from './to-range';

describe('toRange', () => {
  it('should return the correct start and end for an IPv4 CIDR', () => {
    const cidr = '192.168.1.0/24';
    const expected = {
      start: '192.168.1.0',
      end: '192.168.1.255',
    };
    expect(toRange(cidr)).toEqual(expected);
  });

  it('should return the correct start and end for an IPv6 CIDR', () => {
    const cidr = '2001:db8::/64';
    const expected = {
      start: '2001:db8::',
      end: '2001:db8::ffff:ffff:ffff:ffff',
    };
    expect(toRange(cidr)).toEqual(expected);
  });

  it('should handle a /32 IPv4 CIDR', () => {
    const cidr = '1.2.3.4/32';
    const expected = {
      start: '1.2.3.4',
      end: '1.2.3.4',
    };
    expect(toRange(cidr)).toEqual(expected);
  });

  it('should handle a /128 IPv6 CIDR', () => {
    const cidr = '::1/128';
    const expected = {
      start: '::1',
      end: '::1',
    };
    expect(toRange(cidr)).toEqual(expected);
  });

  it('should handle a CIDR without a prefix (IPv4)', () => {
    const cidr = '192.168.1.1';
    const expected = {
      start: '192.168.1.1',
      end: '192.168.1.1',
    };
    expect(toRange(cidr)).toEqual(expected);
  });

  it('should handle a CIDR without a prefix (IPv6)', () => {
    const cidr = '::1';
    const expected = {
      start: '::1',
      end: '::1',
    };
    expect(toRange(cidr)).toEqual(expected);
  });
});
