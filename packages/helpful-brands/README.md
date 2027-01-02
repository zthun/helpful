# Helpful Brands

Build custom brand records or use built-in fixtures for UI demos, backend
services, and tests. Fixture IDs generally follow names in
[Font Awesome's brand icon collection](https://fontawesome.com/search?o=r&m=free&f=brands).

## Installation

```sh
npm install @zthun/helpful-brands
yarn add @zthun/helpful-brands
```

Use `npm install --save-dev` or `yarn add --dev` if you only need the package
for tests or development.

## Features

| Feature                        | Description                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------ |
| [Brand](./src/brand/README.md) | Build custom records, use known brands, and create a searchable data source with field metadata. |

## Usage

```ts
import type { IZBrand } from "@zthun/helpful-brands";
import { ZBrandBuilder, ZBrandKnown } from "@zthun/helpful-brands";

const brand: IZBrand = new ZBrandBuilder()
  .id("facebook")
  .name("Facebook")
  .founded("2004-02-04")
  .owner("Meta Platforms")
  .build();

const facebook = ZBrandKnown.facebook();
const x = ZBrandKnown.x();
const instagram = ZBrandKnown.instagram();
const brands = ZBrandKnown.all(); // New array of brand records
```

For a search or pagination demo, use the built-in data source. It searches
brand names and owners without regard to case and delays each response by
250 ms so you can exercise loading states.

```ts
import { ZBrandDataSourceFactory } from "@zthun/helpful-brands";

const source = ZBrandDataSourceFactory.create();
const request = { search: "meta", page: 1, size: 5 };
const total = await source.count(request);
const firstPage = await source.retrieve(request);
```
