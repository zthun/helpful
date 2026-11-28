# Brand

[Back to Helpful Brands](../../README.md)

Build brand records or use the built-in fixtures to populate demos and tests.
The brand data source supports case-insensitive search by name or owner and
simulates a 250 ms response delay.

## Exports

| Export                                                       | Kind      | Description                                                                                                         |
| ------------------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------- |
| [`IZBrand`](./brand.mts)                                     | Interface | A record with an ID, display name, active flag, and optional founding date and owner.                               |
| [`ZBrandBuilder`](./brand.mts)                               | Class     | Builds custom records. Each call to `build()` returns a copy.                                                       |
| [`ZBrandKnown`](./brand-known.mts)                           | Class     | Creates individual fixtures and returns all fixtures in a fresh array through `all()`.                              |
| [`ZBrandDataSourceFactory`](./brand-data-source-factory.mts) | Class     | Creates an in-memory data source preloaded with known brands.                                                       |
| [`ZBrandMetadata`](./brand-metadata.mts)                     | Class     | Describes searchable brand records for display, editing, and sorting. The Launched field maps to the founding date. |
