# Match

[Back to Helpful Query](../../README.md)

Define matching strategies and adapt them to optional filters.

## Exports

| Export                                                            | Kind      | Description                                                                                                            |
| ----------------------------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- |
| [`IZDataMatch<TData, TFilter>`](./data-match.mts)                 | Interface | Interface exposing `match(data, filter): boolean`.                                                                     |
| [`ZDataMatchAlways`](./data-match-always.mts)                     | Class     | Matching implementation whose `match()` always returns true.                                                           |
| [`ZDataMatchOptional<TData, TFilter>`](./data-match-optional.mts) | Class     | Wraps another matcher. Null or undefined filters match every item; other filters are forwarded to the wrapped matcher. |

## Usage

```ts
import { ZDataMatchOptional, ZDataSearchText } from "@zthun/helpful-query";

const match = new ZDataMatchOptional(new ZDataSearchText());
match.match("Ada", undefined); // true
match.match("Ada", "ad"); // true
match.match("Ada", "grace"); // false
```
