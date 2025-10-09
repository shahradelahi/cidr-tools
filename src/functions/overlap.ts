import { CIDR } from '@se-oss/ip-address';

/**
 * Checks if two sets of CIDRs overlap.
 *
 * @param cidrsA The first array of CIDRs.
 * @param cidrsB The second array of CIDRs.
 * @returns `true` if there is any overlap, `false` otherwise.
 * @example
 * ```ts
 * overlap(['1.0.0.0/24'], ['1.0.0.128/25']);
 * //=> true
 *
 * overlap(['1.0.0.0/25'], ['1.0.0.128/25']);
 * //=> false
 * ```
 */
export function overlap(cidrsA: string[], cidrsB: string[]): boolean {
  const mergedA = Array.from(new Set(cidrsA)).map((c) => new CIDR(c));
  const mergedB = Array.from(new Set(cidrsB)).map((c) => new CIDR(c));

  for (const netA of mergedA) {
    for (const netB of mergedB) {
      if (netA.version !== netB.version) {
        continue;
      }

      const startA = netA.network.toBigInt();
      const endA = netA.broadcast.toBigInt();
      const startB = netB.network.toBigInt();
      const endB = netB.broadcast.toBigInt();

      if (startA <= endB && startB <= endA) {
        return true;
      }
    }
  }

  return false;
}
