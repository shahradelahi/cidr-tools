import type { IPMeta, IPVersion } from '@/typings';

function biggestPowerOfTwo(num: bigint): bigint {
  if (num <= 0n) {
    return 0n;
  }
  const bitLength = BigInt(num.toString(2).length - 1);
  return 2n ** bitLength;
}

/**
 * Decomposes a non-CIDR-aligned IP range into the smallest possible list of
 * CIDR-aligned subnets that perfectly cover the range.
 *
 * This is a key algorithm for CIDR manipulation. It works by finding the largest
 * possible CIDR block that can fit at the current position in the range,
 * adding it to the list, and then moving to the next unallocated IP address
 * until the entire range is covered.
 *
 * @param start The start of the IP range.
 * @param end The end of the IP range.
 * @param version The IP version (4 or 6).
 * @returns An array of IP metas representing the subnets.
 */
export function subparts(start: bigint, end: bigint, version: IPVersion): IPMeta[] {
  const parts: IPMeta[] = [];
  let current = start;
  while (current <= end) {
    const remainingSize = end - current + 1n;
    let partSize = biggestPowerOfTwo(remainingSize);
    while (current / partSize !== (current + partSize - 1n) / partSize) {
      partSize /= 2n;
      if (partSize === 0n) {
        // Should not happen with correct logic, but as a safeguard:
        throw new Error('Could not determine part size in subparts');
      }
    }
    parts.push({
      start: current,
      end: current + partSize - 1n,
      version,
    });
    current += partSize;
  }
  return parts;
}
