import { CIDR } from '@se-oss/ip-address';

import type { IPVersion } from '@/typings';

export interface ParsedCIDR {
  version: IPVersion;
  prefix: number;
  start: bigint;
  end: bigint;
}

/**
 * Parses a CIDR string into its component parts.
 *
 * @param cidr The CIDR string to parse.
 * @returns An object containing the start and end of the range as BigInts, the IP version, and the prefix length.
 * @example
 * ```ts
 * parse('1.2.3.0/24');
 * //=> { start: 16909056n, end: 16909311n, version: 4, prefix: 24 }
 *
 * parse('::1');
 * //=> { start: 1n, end: 1n, version: 6, prefix: 128 }
 * ```
 */
export function parse(cidr: string): ParsedCIDR {
  const c = new CIDR(cidr);
  return {
    version: c.version,
    prefix: c.prefix,
    start: c.network.toBigInt(),
    end: c.broadcast.toBigInt(),
  };
}
