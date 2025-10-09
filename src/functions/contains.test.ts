import { describe, expect, it } from 'vitest';

import { contains } from './contains';

describe('contains', () => {
  it('should return true when a network contains another network', () => {
    const networkA = ['1.0.0.0/24'];
    const networkB = ['1.0.0.1/24'];
    expect(contains(networkA, networkB)).toBe(true);
  });

  it('should return true when a network contains an IP', () => {
    const networkA = ['1.0.0.0/24'];
    const ip = ['1.0.0.1'];
    expect(contains(networkA, ip)).toBe(true);
  });

  it('should return false when a network does not contain another network', () => {
    const networkA = ['1.0.0.0/24'];
    const networkB = ['2.0.0.0/24'];
    expect(contains(networkA, networkB)).toBe(false);
  });

  it('should handle IPv6', () => {
    const networkA = ['::/64'];
    const networkB = ['::/96'];
    expect(contains(networkA, networkB)).toBe(true);
  });

  it('should handle multiple networks and targets', () => {
    const privates = [
      '10.0.0.0/8',
      '172.16.0.0/12',
      '192.168.0.0/16',
      '::1/128',
      'fc00::/7',
      'fe80::/64',
    ];
    const targets = ['192.168.1.1', 'fe80::1'];
    expect(contains(privates, targets)).toBe(true);
  });

  it('should return false if not all targets are contained', () => {
    const privates = ['10.0.0.0/8', '192.168.0.0/16'];
    const targets = ['192.168.1.1', '8.8.8.8'];
    expect(contains(privates, targets)).toBe(false);
  });

  it('should return false for mixed IP versions', () => {
    const networkA = ['1.0.0.0/8'];
    const networkB = ['::1'];
    expect(contains(networkA, networkB)).toBe(false);
  });

  it('should return true when a target is contained in any of the base networks', () => {
    const networkA = ['1.0.0.0/25', '1.0.0.128/25']; // Together they form 1.0.0.0/24
    const networkB = ['1.0.0.1', '1.0.0.129'];
    expect(contains(networkA, networkB)).toBe(true);
  });

  it('should be compatible with cidr-tools', () => {
    const networkA = ['1.0.0.0/24', '2.0.0.0/24'];
    const networkB = ['1.0.0.1'];
    expect(contains(networkA, networkB)).toBe(true);
  });

  it('should be compatible with fast-cidr-tools', () => {
    const networkA = ['1.0.0.0/24', '::/0', '3.0.0.0/24'];
    const networkB = ['::1', '::2'];
    expect(contains(networkA, networkB)).toBe(true);
  });

  it('should return true for empty target array', () => {
    expect(contains(['1.0.0.0/8'], [])).toBe(true);
  });

  it('should return false for empty network array with non-empty target', () => {
    expect(contains([], ['8.8.8.8'])).toBe(false);
  });
});
