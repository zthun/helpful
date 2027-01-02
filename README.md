# Helpful

Helpful collects JavaScript and TypeScript utilities that would otherwise be
rewritten in each application. Install individual packages for tasks such as
building addresses, validating related fields, or displaying a page of data.
Each package README includes installation instructions and links to its API
guides.

## Packages

| Package                                                                | Description                                                                              |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [`@zthun/helpful-brands`](./packages/helpful-brands/README.md)         | Brand fixtures, a builder, and an in-memory data source for demos and tests.             |
| [`@zthun/helpful-fn`](./packages/helpful-fn/README.md)                 | Utilities for addresses, branded types, dates, strings, data shapes, and async work.     |
| [`@zthun/helpful-query`](./packages/helpful-query/README.md)           | Data source contracts and tools for filtering, sorting, searching, and pagination.       |
| [`@zthun/helpful-react`](./packages/helpful-react/README.md)           | React hooks and browser services for state, keyboard interactions, and file selection.   |
| [`@zthun/helpful-reflection`](./packages/helpful-reflection/README.md) | Decorators for attaching and reading named tags on classes and members.                  |
| [`@zthun/helpful-validation`](./packages/helpful-validation/README.md) | Additional class-validator decorators for whitespace, data URIs, and related properties. |

## Building a Searchable List

Start with the [brand fixtures](./packages/helpful-brands/src/brand/README.md)
to try a search without setting up a server. Use a
[data request](./packages/helpful-query/src/source/README.md) to specify the
search text, [filter](./packages/helpful-query/src/filter/README.md), sort
order, and page. In React,
[`usePageViewState`](./packages/helpful-react/src/view-state/README.md) loads
the page and total count independently.

When the backend is ready, implement `IZDataSource<T>` with `count` and
`retrieve` to replace the fixture source while keeping the same request format.

## License

Licensed under the [MIT License](./LICENSE).
