import { CIDR } from '@se-oss/ip-address';

/**
 * Creates a subnet mask from a CIDR string.
 *
 * @param cidr The CIDR string (e.g., "192.168.1.0/24").
 * @returns The subnet mask as an IP address string.
 * @example
 * ```ts
 * toMask('192.168.1.0/24');
 * //=> '255.255.255.0'
 *
 * toMask('2001:db8::/64');
 * //=> 'ffff:ffff:ffff:ffff::'
 * ```
 */
export function toMask(cidr: string): string {
  return new CIDR(cidr).netmask.address;
}
