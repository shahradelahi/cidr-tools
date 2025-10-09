import { IPv4, IPv6 } from '@se-oss/ip-address';

import { BITS } from '@/constants';
import type { IPMeta } from '@/typings';

/**
 * Converts a single IP range to a single CIDR string.
 *
 * @param ipMeta The internal representation of the IP range.
 * @returns The CIDR string.
 */
export function rangeToCidr(ipMeta: IPMeta): string {
  const { start, end, version } = ipMeta;
  const ip = version === 4 ? IPv4.fromBigInt(start).address : IPv6.fromBigInt(start).address;

  const size = end - start + 1n;

  // Calculate the number of host bits from the size of the range.
  // size.toString(2).length - 1 is a good way to get the bit length of a BigInt.
  const hostBits = BigInt(size.toString(2).length - 1);

  const prefix = BITS[version] - hostBits;

  return `${ip}/${prefix}`;
}
