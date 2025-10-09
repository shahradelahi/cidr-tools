import { describe, expect, it } from 'vitest';

import { normalize } from './normalize';

describe('normalize', () => {
  it('should normalize an IPv4 CIDR', () => {
    const cidr = '1.2.3.4/24';
    const expected = '1.2.3.0/24';
    expect(normalize(cidr)).toBe(expected);
    expect(normalize(cidr)).toBe('1.2.3.0/24');
  });

  it('should normalize an IPv6 CIDR', () => {
    const cidr = '2001:DB8:DEAD:BEEF::1/64';
    const expected = '2001:db8:dead:beef::/64';
    expect(normalize(cidr)).toBe(expected);
    expect(normalize(cidr)).toBe('2001:db8:dead:beef::/64');
  });

  it('should handle a single IP address', () => {
    const ip = '192.168.1.1';
    const expected = '192.168.1.1';
    expect(normalize(ip)).toBe(expected);
    expect(normalize(ip)).toBe('192.168.1.1');
  });

  it('should handle IPv6 compression for single IP', () => {
    const ip = '0:0:0:0:0:0:0:1';
    const expected = '::1';
    expect(normalize(ip)).toBe(expected);
    expect(normalize(ip)).toBe('::1');
  });

  it('should handle an array of CIDRs', () => {
    const cidrs = ['1.2.3.4/24', '::1'];
    const expected = ['1.2.3.0/24', '::1'];
    expect(normalize(cidrs)).toEqual(expected);
    expect(normalize(cidrs)).toEqual(['1.2.3.0/24', '::1']);
  });

  it('should handle full prefix for IPv4', () => {
    const cidr = '1.2.3.4/32';
    const expected = '1.2.3.4/32';
    expect(normalize(cidr)).toBe(expected);
    expect(normalize(cidr)).toBe('1.2.3.4/32');
  });

  it('should handle full prefix for IPv6', () => {
    const cidr = '::1/128';
    const expected = '::1/128';
    expect(normalize(cidr)).toBe(expected);
    expect(normalize(cidr)).toBe('::1/128');
  });
});
