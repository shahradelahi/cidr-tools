import { describe, expect, it } from 'vitest';

import { expand } from './expand';

describe('expand', () => {
  it('should expand a single IPv4 CIDR', () => {
    const cidr = ['1.2.3.0/31'];
    const expected = ['1.2.3.0', '1.2.3.1'];
    expect(expand(cidr)).toEqual(expected);
  });

  it('should expand a single IPv6 CIDR', () => {
    const cidr = ['1::/126'];
    const expected = ['1::', '1::1', '1::2', '1::3'];
    expect(expand(cidr)).toEqual(expected);
  });

  it('should handle multiple CIDRs and merge them before expanding', () => {
    const cidrs = ['1.0.0.0/31', '1.0.0.2/31']; // expands to 1.0.0.0 to 1.0.0.3
    const expected = ['1.0.0.0', '1.0.0.1', '1.0.0.2', '1.0.0.3'];
    expect(expand(cidrs)).toEqual(expected);
  });

  it('should return an empty array for an empty input', () => {
    expect(expand([])).toEqual([]);
  });

  it('should handle a single IP address', () => {
    const cidr = ['192.168.1.1/32'];
    const expected = ['192.168.1.1'];
    expect(expand(cidr)).toEqual(expected);
  });

  it('should handle a mix of IPv4 and IPv6', () => {
    const cidrs = ['1.2.3.0/31', '1::/127'];
    const expected = ['1.2.3.0', '1.2.3.1', '1::', '1::1'];
    expect(expand(cidrs)).toEqual(expect.arrayContaining(expected));
  });

  it('should be compatible with fast-cidr-tools', () => {
    const cidr = ['2008:db1::/127'];
    const expected = ['2008:db1::', '2008:db1::1'];
    expect(expand(cidr)).toEqual(expected);
  });
});
