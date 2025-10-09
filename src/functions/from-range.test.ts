import { describe, expect, it } from 'vitest';

import { fromRange } from './from-range';

describe('fromRange', () => {
  it('should convert a simple IPv4 range to a list of CIDRs', () => {
    const startIp = '192.168.0.0';
    const endIp = '192.168.1.255';
    const expected = ['192.168.0.0/23'];
    expect(fromRange(startIp, endIp)).toEqual(expected);
  });

  it('should convert a non-aligned IPv4 range to a list of CIDRs', () => {
    const startIp = '10.0.0.10';
    const endIp = '10.0.0.45';
    const expected = [
      '10.0.0.10/31',
      '10.0.0.12/30',
      '10.0.0.16/28',
      '10.0.0.32/29',
      '10.0.0.40/30',
      '10.0.0.44/31',
    ];
    expect(fromRange(startIp, endIp)).toEqual(expected);
  });

  it('should handle a single IP range for IPv4', () => {
    const startIp = '1.2.3.4';
    const endIp = '1.2.3.4';
    const expected = ['1.2.3.4/32'];
    expect(fromRange(startIp, endIp)).toEqual(expected);
  });

  it('should convert a simple IPv6 range to a list of CIDRs', () => {
    const startIp = '2001:db8::';
    const endIp = '2001:db8:0:0:ffff:ffff:ffff:ffff';
    const expected = ['2001:db8::/64'];
    expect(fromRange(startIp, endIp)).toEqual(expected);
  });

  it('should handle a single IP range for IPv6', () => {
    const startIp = '::1';
    const endIp = '::1';
    const expected = ['::1/128'];
    expect(fromRange(startIp, endIp)).toEqual(expected);
  });

  it('should throw an error if start IP is greater than end IP', () => {
    const startIp = '192.168.1.10';
    const endIp = '192.168.1.0';
    expect(() => fromRange(startIp, endIp)).toThrow(
      'Start IP must be less than or equal to end IP'
    );
  });

  it('should throw an error for mismatched IP versions', () => {
    const startIp = '192.168.1.0';
    const endIp = '::1';
    expect(() => fromRange(startIp, endIp)).toThrow('Start and end IP versions must match');
  });
});
