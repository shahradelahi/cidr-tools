import { describe, expect, it } from 'vitest';

import { overlap } from './overlap';

describe('overlap', () => {
  it('should return true for overlapping IPv4 networks', () => {
    const a = ['1.0.0.0/24'];
    const b = ['1.0.0.128/25'];
    expect(overlap(a, b)).toBe(true);
  });

  it('should return false for non-overlapping IPv4 networks', () => {
    const a = ['1.0.0.0/25'];
    const b = ['1.0.0.128/25'];
    expect(overlap(a, b)).toBe(false);
  });

  it('should return true for overlapping IPv6 networks', () => {
    const a = ['2001:db8::/32'];
    const b = ['2001:db8:1::/48'];
    expect(overlap(a, b)).toBe(true);
  });

  it('should return false for non-overlapping IPv6 networks', () => {
    const a = ['2001:db8::/48'];
    const b = ['2001:db9::/48'];
    expect(overlap(a, b)).toBe(false);
  });

  it('should return false for mixed IPv4 and IPv6 networks', () => {
    const a = ['0.0.0.0/0'];
    const b = ['::/0'];
    expect(overlap(a, b)).toBe(false);
  });

  it('should handle multiple networks in both arrays', () => {
    const a = ['1.0.0.0/24', '10.0.0.0/8'];
    const b = ['192.168.1.1/32', '10.0.0.1/32'];
    expect(overlap(a, b)).toBe(true);
  });

  it('should return true when one network fully contains another', () => {
    const a = ['1.0.0.0/16'];
    const b = ['1.0.0.0/24'];
    expect(overlap(a, b)).toBe(true);
  });

  it('should be compatible with cidr-tools', () => {
    const a = ['fe80:1::', 'fe80::/10'];
    const b = ['fe80::/10'];
    expect(overlap(a, b)).toBe(true);
  });

  it('should be compatible with fast-cidr-tools', () => {
    const a = ['10.119.0.0/16'];
    const b = ['172.20.250.229/31', '10.119.10.6/24'];
    expect(overlap(a, b)).toBe(true);
  });
});
