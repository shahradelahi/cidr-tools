import { parseCIDR, parseIP } from '@se-oss/ip-address';

function doNormalize(cidr: string): string {
  if (cidr.includes('/')) {
    const c = parseCIDR(cidr);
    // For CIDRs like 1.2.3.4/24, we want 1.2.3.0/24
    return `${c.network.address}/${c.prefix}`;
  }
  // For plain IPs, parseIP handles compression (e.g., for IPv6)
  return parseIP(cidr).address;
}

// Overloads for type safety
export function normalize(cidr: string): string;
export function normalize(cidrs: string[]): string[];
/**
 * Normalizes a CIDR or an array of CIDRs to their canonical form.
 *
 * @param arg A single CIDR string or an array of CIDR strings.
 * @returns The normalized CIDR string or an array of normalized CIDR strings.
 * @example
 * ```ts
 * normalize('1.2.3.4/24');
 * //=> '1.2.3.0/24'
 *
 * normalize(['1.2.3.4/24', '::1']);
 * //=> ['1.2.3.0/24', '::1']
 * ```
 */
export function normalize(arg: string | string[]): string | string[] {
  if (Array.isArray(arg)) {
    return arg.map(doNormalize);
  }
  return doNormalize(arg);
}
