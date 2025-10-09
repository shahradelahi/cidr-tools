import { CIDR } from '@se-oss/ip-address';

import type { IPMeta } from '@/typings';

/**
 * Checks if a set of networks fully contains a set of target IPs or CIDRs.
 *
 * @param networks The array of networks to check against.
 * @param targets The array of IPs or CIDRs to check for containment.
 * @returns `true` if all targets are contained within the networks, `false` otherwise.
 * @example
 * ```ts
 * contains(['1.0.0.0/24', '::/64'], ['1.0.0.128', '::1']);
 * //=> true
 *
 * contains(['1.0.0.0/24'], ['2.0.0.1']);
 * //=> false
 * ```
 */
export function contains(networks: string[], targets: string[]): boolean {
  if (targets.length === 0) {
    return true;
  }
  if (networks.length === 0) {
    return false;
  }

  const parsedNetworks: IPMeta[] = networks.map((n) => {
    const c = new CIDR(n);
    return {
      start: c.network.toBigInt(),
      end: c.broadcast.toBigInt(),
      version: c.version,
    };
  });

  return targets.every((target) => {
    const t = new CIDR(target);
    const targetMeta: IPMeta = {
      start: t.network.toBigInt(),
      end: t.broadcast.toBigInt(),
      version: t.version,
    };

    return parsedNetworks.some(
      (net) =>
        net.version === targetMeta.version &&
        net.start <= targetMeta.start &&
        net.end >= targetMeta.end
    );
  });
}
