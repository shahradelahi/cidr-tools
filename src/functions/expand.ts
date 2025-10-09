import { CIDR, IPv4, IPv6 } from '@se-oss/ip-address';

import type { IP } from '@/typings';

import { merge } from './merge';

/**
 * Expands a list of CIDRs into an array of individual IP addresses.
 *
 * @param cidrs The array of CIDRs to expand.
 * @returns An array of IP addresses.
 * @example
 * ```ts
 * expand(['1.2.3.0/31']);
 * //=> ['1.2.3.0', '1.2.3.1']
 *
 * expand(['1::/127']);
 * //=> ['1::', '1::1']
 * ```
 */
export function expand(cidrs: string[]): IP[] {
  const merged = merge(cidrs).map((c) => new CIDR(c));
  const ips: IP[] = [];

  for (const cidr of merged) {
    const start = cidr.network.toBigInt();
    const end = cidr.broadcast.toBigInt();
    for (let i = start; i <= end; i++) {
      const ip = cidr.version === 4 ? IPv4.fromBigInt(i) : IPv6.fromBigInt(i);
      ips.push(ip.address);
    }
  }

  return ips;
}
