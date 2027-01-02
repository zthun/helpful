# Address

Represent street or postal addresses as data. Every field is optional, so the
same model can store a full address or just a locality and country.

## Exports

| Export                               | Kind      | Description                                                    |
| ------------------------------------ | --------- | -------------------------------------------------------------- |
| [`IZAddress`](./address.mts)         | Interface | Optional street, locality, postal, region, and country fields. |
| [`ZAddressBuilder`](./address.mts)   | Class     | Builds or copies addresses with chainable setters.             |
| [`ZCountryCode`](./country-code.mts) | Enum      | ISO 3166-1 alpha-2 codes and an `Unknown` placeholder.         |

## Usage

```ts
import { ZAddressBuilder, ZCountryCode } from "@zthun/helpful-fn";

const address = new ZAddressBuilder()
  .street("123 Main St\nApt 4")
  .city("Boston")
  .state("MA")
  .zip("02108")
  .country(ZCountryCode.UnitedStates)
  .build();
```

`city()`, `town()`, and `municipality()` all set `locality`. Similarly, `zip()`
sets `postal`, and `state()` and `province()` set `region`. The last call for
each field wins. Calling a setter without an argument sets it to `undefined`.

```ts
const updated = new ZAddressBuilder().copy(address).town("Salem").zip().build();
updated.locality; // "Salem"
updated.postal; // undefined
address.postal; // "02108"
```

Postal codes are strings, which preserves leading zeros,
letters, and separators. The builder stores values as supplied. Use
`ZCountryCode.Unknown` to explicitly represent an unknown country.

`copy(address)` replaces the builder's contents with a copy. Each `build()`
returns an independent snapshot. `holmes()` fills in a sample address for tests
and demos.
