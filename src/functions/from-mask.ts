import { parseIP } from '@se-oss/ip-address';

/**
 * Creates a CIDR string from an IP address and a subnet mask.
 *
 * @param ip The IP address.
 * @param mask The subnet mask.
 * @returns The CIDR string.
 * @example
 * ```ts
 * fromMask('192.168.1.1', '255.255.255.0');
 * //=> '192.168.1.0/24'
 *
 * fromMask('2001:db8:dead:beef::1', 'ffff:ffff:ffff:ffff::');
 * //=> '2001:db8:dead:beef::/64'
 * ```
 */
export function fromMask(ip: string, mask: string): string {
  const ipInstance = parseIP(ip);
  const maskInstance = parseIP(mask);

  if (ipInstance.version !== maskInstance.version) {
    throw new Error('IP and mask versions must match');
  }

  const networkAddress = ipInstance.and(maskInstance as any); // TODO: Fix the type

  // Calculate prefix from mask
  let prefix = 0;
  let maskBigInt = maskInstance.toBigInt();
  while (maskBigInt > 0) {
    if ((maskBigInt & 1n) === 1n) {
      prefix++;
    }
    maskBigInt >>= 1n;
  }

  return `${networkAddress.address}/${prefix}`;
}
