import type { IPVersion } from '@/typings';

export const BITS: Record<IPVersion, bigint> = {
  4: 32n,
  6: 128n,
};
