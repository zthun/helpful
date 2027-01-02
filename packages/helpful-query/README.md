# Helpful Query

Give data-driven components a common way to filter, sort, search, and paginate
records in applications.

## Installation

```sh
npm install @zthun/helpful-query
yarn add @zthun/helpful-query
```

## The Source Pattern

A component sends a request to an `IZDataSource<T>` and manages its own loading
state and controls. The request can contain a filter, search term, sort
criteria, and pagination. The source's `count(request)` returns the total before
pagination, and `retrieve(request)` returns the requested page.

Use `ZDataSourceStatic` for in-memory data. Implement `IZDataSource<T>` to
connect the same component to a remote service that handles requests on the
server.

## Features

Import the public exports in these guides from `@zthun/helpful-query`. Use
`import type` for type-only exports.

| Feature                                | Description                                                                                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [aggregate](./src/aggregate/README.md) | Represent named aggregate results such as counts, totals, or averages.                               |
| [filter](./src/filter/README.md)       | Build, evaluate, serialize, and parse filters for object fields or whole values.                     |
| [match](./src/match/README.md)         | Define matching strategies and adapt them to optional filters.                                       |
| [metadata](./src/metadata/README.md)   | Describe fields for consumers that display, edit, or sort data.                                      |
| [page](./src/page/README.md)           | Represent a page of items together with the total item count.                                        |
| [search](./src/search/README.md)       | Match text using case-insensitive substring searches.                                                |
| [sort](./src/sort/README.md)           | Build sort criteria, serialize them, and cycle a single-column sort.                                 |
| [source](./src/source/README.md)       | Request, count, and retrieve data through the source pattern, including an in-memory implementation. |

## Usage

```ts
import {
  ZDataRequestBuilder,
  ZDataSourceStatic,
  ZSortBuilder,
} from "@zthun/helpful-query";

const source = new ZDataSourceStatic([{ name: "Grace" }, { name: "Ada" }]);
const request = new ZDataRequestBuilder()
  .page(1)
  .size(1)
  .sort(new ZSortBuilder().ascending("name").build())
  .build();

await source.count(request); // 2
await source.retrieve(request); // [{ name: "Ada" }]
```

## Choosing a Filter

Pass a filter object or an expression string to `ZDataRequestBuilder.filter()`.
For example, to distinguish an empty selection from an unrestricted list:

```ts
import {
  ZDataRequestBuilder,
  ZFilterCollectionBuilder,
} from "@zthun/helpful-query";

function selectedNames(names: string[]) {
  const filter = names.length
    ? new ZFilterCollectionBuilder("name").in().values(names).build()
    : "false()";
  return new ZDataRequestBuilder().filter(filter).build();
}
```

`false()` returns no matches. Use `true()` instead if an empty selection should
show all search results. See [Filter](./src/filter/README.md) for logical
groups, expression syntax, and examples of both forms.
