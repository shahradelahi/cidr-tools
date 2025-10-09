import { describe, expect, it } from 'vitest';

import type { IPMeta } from '@/typings';

import { rangeToCidr } from './range-to-cidr';

describe('rangeToCidr', () => {
  it('should convert a simple IPv4 range to a CIDR string', () => {
    const ipMeta: IPMeta = { start: 16777216n, end: 16777471n, version: 4 }; // 1.0.0.0/24
    const expected = '1.0.0.0/24';
    expect(rangeToCidr(ipMeta)).toBe(expected);
  });

  it('should handle a /32 IPv4 range', () => {
    const ipMeta: IPMeta = { start: 16777217n, end: 16777217n, version: 4 }; // 1.0.0.1/32
    const expected = '1.0.0.1/32';
    expect(rangeToCidr(ipMeta)).toBe(expected);
  });

  it('should convert a simple IPv6 range to a CIDR string', () => {
    const ipMeta: IPMeta = { start: 0n, end: 1n, version: 6 }; // ::/127
    const expected = '::/127';
    expect(rangeToCidr(ipMeta)).toBe(expected);
  });

  it('should handle a /128 IPv6 range', () => {
    const ipMeta: IPMeta = { start: 1n, end: 1n, version: 6 }; // ::1/128
    const expected = '::1/128';
    expect(rangeToCidr(ipMeta)).toBe(expected);
  });

  it('should handle a larger IPv6 range', () => {
    const start = 42540766411282592856903984951653826560n; // 2001:db8::
    const end = 42540766490510755371168322545197776895n; // 2001:db8:ffff:ffff:ffff:ffff:ffff:ffff
    const ipMeta: IPMeta = { start, end, version: 6 }; // 2001:db8::/32
    const expected = '2001:db8::/32';
    expect(rangeToCidr(ipMeta)).toBe(expected);
  });
});
