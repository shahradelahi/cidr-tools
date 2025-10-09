import { parseCIDR } from '@se-oss/ip-address';

/**
 * Sorts an array of CIDR strings.
 * IPv4 CIDRs are sorted before IPv6.
 *
 * @param cidrs The array of CIDR strings to sort.
 * @returns A new array with the sorted CIDR strings.
 * @example
 * ```ts
 * sort(['10.0.0.0/8', '192.168.1.0/24', '172.16.0.0/12']);
 * //=> ['10.0.0.0/8', '172.16.0.0/12', '192.168.1.0/24']
 *
 * sort(['2001:db8::/32', '::1/128', 'fc00::/7']);
 * //=> ['::1/128', '2001:db8::/32', 'fc00::/7']
 * ```
 */
export function sort(cidrs: string[]): string[] {
  return cidrs
    .map((c) => parseCIDR(c))
    .sort((a, b) => {
      if (a.version !== b.version) {
        return a.version - b.version; // IPv4 before IPv6
      }
      const networkCompare = a.network.compare(b.network as any);
      if (networkCompare !== 0) {
        return networkCompare;
      }
      // If networks are the same, sort by prefix length
      return a.prefix - b.prefix;
    })
    .map((c) => c.toString());
}
