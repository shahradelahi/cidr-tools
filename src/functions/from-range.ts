import { parseIP } from '@se-oss/ip-address';

import { rangeToCidr } from '@/internal/range-to-cidr';
import { subparts } from '@/internal/subpart';
import type { IP } from '@/typings';

/**
 * Calculates the smallest possible list of CIDRs that fully cover the range
 * between a start and an end IP address.
 *
 * @param startIp The starting IP address of the range.
 * @param endIp The ending IP address of the range.
 * @returns An array of CIDR strings.
 * @example
 * ```ts
 * fromRange('192.168.0.0', '192.168.1.255');
 * // => ['192.168.0.0/23']
 *
 * fromRange('10.0.0.10', '10.0.0.45');
 * // => [
 * //   '10.0.0.10/31',
 * //   '10.0.0.12/30',
 * //   '10.0.0.16/28',
 * //   '10.0.0.32/29',
 * //   '10.0.0.40/30',
 * //   '10.0.0.44/31'
 * // ]
 * ```
 */
export function fromRange(startIp: IP, endIp: IP): string[] {
  const start = parseIP(startIp);
  const end = parseIP(endIp);

  if (start.version !== end.version) {
    throw new Error('Start and end IP versions must match');
  }

  const startBigInt = start.toBigInt();
  const endBigInt = end.toBigInt();

  if (startBigInt > endBigInt) {
    throw new Error('Start IP must be less than or equal to end IP');
  }

  const parts = subparts(startBigInt, endBigInt, start.version);

  return parts.map(rangeToCidr);
}
