import { describe, expect, it } from 'vitest';

import { parse } from './parse';

describe('parse', () => {
  it('should parse an IPv4 CIDR correctly', () => {
    const cidr = '1.2.3.4/24';
    const expected = {
      version: 4,
      prefix: 24,
      start: 16909056n,
      end: 16909311n,
    };
    const result = parse(cidr);

    expect(result.version).toBe(expected.version);
    expect(result.prefix).toBe(expected.prefix);
    expect(result.start).toBe(expected.start);
    expect(result.end).toBe(expected.end);
  });

  it('should parse an IPv6 CIDR correctly', () => {
    const cidr = '2001:db8::/64';
    const expected = {
      version: 6,
      prefix: 64,
      start: 42540766411282592856903984951653826560n,
      end: 42540766411282592875350729025363378175n,
    };
    const result = parse(cidr);

    expect(result.version).toBe(expected.version);
    expect(result.prefix).toBe(expected.prefix);
    expect(result.start).toBe(expected.start);
    expect(result.end).toBe(expected.end);
  });

  it('should handle a single IPv4 address', () => {
    const ip = '1.2.3.4';
    const expected = {
      version: 4,
      prefix: 32,
      start: 16909060n,
      end: 16909060n,
    };
    const result = parse(ip);

    expect(result.version).toBe(expected.version);
    expect(result.prefix).toBe(expected.prefix);
    expect(result.start).toBe(expected.start);
    expect(result.end).toBe(expected.end);
  });

  it('should handle a single IPv6 address', () => {
    const ip = '::1';
    const expected = {
      version: 6,
      prefix: 128,
      start: 1n,
      end: 1n,
    };
    const result = parse(ip);

    expect(result.version).toBe(expected.version);
    expect(result.prefix).toBe(expected.prefix);
    expect(result.start).toBe(expected.start);
    expect(result.end).toBe(expected.end);
  });

  it('should throw an error for invalid input', () => {
    expect(() => parse('invalid')).toThrow();
  });
});
