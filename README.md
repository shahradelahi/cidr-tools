# @se-oss/cidr-tools

[![CI](https://github.com/shahradelahi/cidr-tools/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/shahradelahi/cidr-tools/actions/workflows/ci.yml)
[![NPM Version](https://img.shields.io/npm/v/@se-oss/cidr-tools.svg)](https://www.npmjs.com/package/@se-oss/cidr-tools)
[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat)](/LICENSE)
![npm bundle size](https://img.shields.io/bundlephobia/minzip/@se-oss/cidr-tools)
[![Install Size](https://packagephobia.com/badge?p=@se-oss/cidr-tools)](https://packagephobia.com/result?p=@se-oss/cidr-tools)

_@se-oss/cidr-tools_ is a library for working with CIDR blocks, IP addresses, and network ranges.

- [Installation](#-installation)
- [Usage](#-usage)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [License](#license)

## 📦 Installation

```bash
pnpm install @se-oss/cidr-tools
```

<details>
<summary>Install using your favorite package manager</summary>

**npm**

```bash
npm install @se-oss/cidr-tools
```

**yarn**

```bash
yarn add @se-oss/cidr-tools
```

</details>

## 📖 Usage

```typescript
import { contains, exclude, merge, overlap, parse } from '@se-oss/cidr-tools';

// Clean up and combine messy CIDR lists.
// `merge` takes an array of CIDRs and combines any that are adjacent or overlapping.
const messyCIDRs = ['1.0.0.0/24', '1.0.1.0/24', '10.0.0.0/16'];
const cleanCIDRs = merge(messyCIDRs);
//=> ['1.0.0.0/23', '10.0.0.0/16']

// Carve out a subnet from a larger network.
// `exclude` removes a list of CIDRs from a base list.
const network = ['10.0.0.0/16'];
const reserved = ['10.0.255.0/24'];
const available = exclude(network, reserved);
//=> ['10.0.0.0/17', '10.0.128.0/18', '10.0.192.0/19', '10.0.224.0/20', '10.0.240.0/21', '10.0.248.0/22', '10.0.252.0/23', '10.0.254.0/24']

// Check if a network contains a specific IP or subnet.
// `contains` is perfect for validating IP addresses against an access control list (ACL).
const allowedNetworks = ['192.168.1.0/24', '2001:db8::/64'];
const userIP = '192.168.1.100';
const isAllowed = contains(allowedNetworks, [userIP]);
//=> true

// See if two lists of networks have any overlap.
// Useful for detecting network configuration conflicts.
const productionVPC = ['10.1.0.0/16'];
const stagingVPC = ['10.1.128.0/17'];
const hasConflict = overlap(productionVPC, stagingVPC);
//=> true
```

## 📚 Documentation

For all configuration options, please see [the API docs](https://www.jsdocs.io/package/@se-oss/cidr-tools).

## 🤝 Contributing

Want to contribute? Awesome! To show your support is to star the project, or to raise issues on [GitHub](https://github.com/shahradelahi/cidr-tools).

Thanks again for your support, it is much appreciated! 🙏

## License

[MIT](/LICENSE) © [Shahrad Elahi](https://github.com/shahradelahi) and [contributors](https://github.com/shahradelahi/cidr-tools/graphs/contributors).
