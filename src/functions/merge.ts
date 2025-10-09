import { CIDR } from '@se-oss/ip-address';

import { rangeToCidr } from '@/internal/range-to-cidr';
import { subparts } from '@/internal/subpart';
import type { IPMeta } from '@/typings';

/**
 * Merges an array of CIDRs into the smallest possible list of CIDRs.
 *
 * @param cidrs The array of CIDRs to merge.
 * @param sort Whether to sort the output.
 * @returns The merged array of CIDRs.
 * @example
 * ```ts
 * merge(['1.0.0.0/24', '1.0.1.0/24']);
 * //=> ['1.0.0.0/23']
 *
 * merge(['1.0.0.0/25', '1.0.0.128/25']);
 * //=> ['1.0.0.0/24']
 * ```
 */
export function merge(cidrs: string[], sort = false): string[] {
  if (cidrs.length <= 1) {
    return cidrs;
  }

  const nets = Array.from(new Set(cidrs)).map((cidr) => {
    const c = new CIDR(cidr);
    return {
      start: c.network.toBigInt(),
      end: c.broadcast.toBigInt(),
      version: c.version,
    };
  });

  // Sort by version, then by start address.
  nets.sort((a, b) => {
    if (a.version !== b.version) {
      return a.version - b.version;
    }
    if (a.start < b.start) {
      return -1;
    }
    if (a.start > b.start) {
      return 1;
    }
    return 0;
  });

  const merged: IPMeta[] = [];
  let current = nets[0];

  if (current) {
    for (let i = 1; i < nets.length; i++) {
      const next = nets[i]!;
      if (
        current.version === next.version &&
        current.end + 1n >= next.start // adjacent or overlapping
      ) {
        // Merge
        if (next.end > current.end) {
          current.end = next.end;
        }
      } else {
        merged.push(current);
        current = next;
      }
    }
    merged.push(current);
  }

  const resultCIDRs = merged.flatMap((ipMeta) => {
    // After merging, a range might need to be split into multiple CIDRs.
    const { start, end, version } = ipMeta;
    return subparts(start, end, version).map(rangeToCidr);
  });

  if (sort) {
    // The result of merging is already sorted by network address.
    // A custom sort is only needed if sorting by prefix or other criteria is required.
    // The default sort here will be lexicographical on the CIDR string.
    resultCIDRs.sort();
  }

  return resultCIDRs;
}
