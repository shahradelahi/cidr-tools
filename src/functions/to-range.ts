import { CIDR } from '@se-oss/ip-address';

import type { IP } from '@/typings';

export interface IPRange {
  start: IP;
  end: IP;
}

/**
 * Gets the start and end IP addresses for a given CIDR.
 *
 * @param cidr The CIDR string.
 * @returns An object with the start and end IP addresses.
 * @example
 * ```ts
 * toRange('192.168.1.0/24');
 * // => { start: '192.168.1.0', end: '192.168.1.255' }
 *
 * toRange('2001:db8::/64');
 * // => { start: '2001:db8::', end: '2001:db8::ffff:ffff:ffff:ffff' }
 * ```
 */
export function toRange(cidr: string): IPRange {
  const c = new CIDR(cidr);
  return {
    start: c.network.address,
    end: c.broadcast.address,
  };
}
