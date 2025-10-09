export type IPv4 = string;
export type IPv6 = string;
export type IP = IPv4 | IPv6;

export type CIDR = string;
export type Network = IP | CIDR;
export type Networks = Network | Network[];

export type IPVersion = 4 | 6;

export interface IPMeta {
  start: bigint;
  end: bigint;
  version: IPVersion;
}
