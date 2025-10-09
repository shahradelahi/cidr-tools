import { CIDR } from '@se-oss/ip-address';

import { rangeToCidr } from '@/internal/range-to-cidr';
import { subparts } from '@/internal/subpart';
import type { IPMeta } from '@/typings';

import { merge } from './merge';

function toIPMeta(cidr: string): IPMeta {
  const c = new CIDR(cidr);
  return {
    start: c.network.toBigInt(),
    end: c.broadcast.toBigInt(),
    version: c.version,
  };
}

/**
 * Excludes a list of CIDRs from a base list of CIDRs.
 *
 * @param base The array of CIDRs to exclude from.
 * @param toExclude The array of CIDRs to exclude.
 * @param sort Whether to sort the output.
 * @returns The remaining array of CIDRs.
 * @example
 * ```ts
 * exclude(['1.0.0.0/23'], ['1.0.1.0/24']);
 * //=> ['1.0.0.0/24']
 *
 * exclude(['1.0.0.0/24', '1.0.1.0/24'], ['1.0.0.128/25']);
 * //=> ["1.0.0.0/25", "1.0.1.0/24"]
 * ```
 */
export function exclude(base: string[], toExclude: string[], sort = false): string[] {
  let bases = merge(base).map(toIPMeta);
  const excls = merge(toExclude).map(toIPMeta);

  for (const excl of excls) {
    const nextBases: IPMeta[] = [];
    for (const b of bases) {
      if (b.version !== excl.version || b.end < excl.start || b.start > excl.end) {
        // No overlap
        nextBases.push(b);
        continue;
      }

      // There is an overlap, calculate the remaining parts
      if (b.start < excl.start) {
        nextBases.push({ start: b.start, end: excl.start - 1n, version: b.version });
      }
      if (b.end > excl.end) {
        nextBases.push({ start: excl.end + 1n, end: b.end, version: b.version });
      }
    }
    bases = nextBases;
  }

  const resultCIDRs = bases.flatMap((ipMeta) =>
    subparts(ipMeta.start, ipMeta.end, ipMeta.version).map(rangeToCidr)
  );

  if (sort) {
    // A simple lexicographical sort is sufficient here as the ranges are disjoint.
    resultCIDRs.sort();
  }

  return resultCIDRs;
}
