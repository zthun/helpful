# Function

[Back to Helpful Functions](../../README.md)

Use these TypeScript type aliases to describe callbacks that take zero, one, or
two arguments. Actions and consumers model side effects, suppliers produce
values without input, and functions compute results from their arguments.
`Async` aliases return promises. `Maybe` aliases let an API accept either a
value or a callback that produces it.

## Exports

| Export                                          | Kind       | Description                                                      |
| ----------------------------------------------- | ---------- | ---------------------------------------------------------------- |
| [`ZAction`](./action.mts)                       | Type alias | A zero-argument callback for side effects.                       |
| [`ZConsumer<A>`](./consumer.mts)                | Type alias | A callback that takes one argument for its side effects.         |
| [`ZConsumerAsync<A>`](./consumer.mts)           | Type alias | A callback that takes one argument and returns `Promise<void>`.  |
| [`ZBiConsumer<A1, A2>`](./consumer.mts)         | Type alias | A callback that takes two arguments for its side effects.        |
| [`ZBiConsumerAsync<A1, A2>`](./consumer.mts)    | Type alias | A callback that takes two arguments and returns `Promise<void>`. |
| [`ZFunction<T, A>`](./function.mts)             | Type alias | A callback that takes one argument and returns `T`.              |
| [`ZFunctionAsync<T, A>`](./function.mts)        | Type alias | A callback that takes one argument and returns `Promise<T>`.     |
| [`ZFunctionMaybe<T, A>`](./function.mts)        | Type alias | Either a value of type `T` or a `ZFunction<T, A>`.               |
| [`ZBiFunction<T, A1, A2>`](./function.mts)      | Type alias | A callback that takes two arguments and returns `T`.             |
| [`ZBiFunctionAsync<T, A1, A2>`](./function.mts) | Type alias | A callback that takes two arguments and returns `Promise<T>`.    |
| [`ZBiFunctionMaybe<T, A1, A2>`](./function.mts) | Type alias | Either a value of type `T` or a `ZBiFunction<T, A1, A2>`.        |
| [`ZSupplier<T>`](./supplier.mts)                | Type alias | A zero-argument callback that returns `T`.                       |
| [`ZSupplierAsync<T>`](./supplier.mts)           | Type alias | A zero-argument callback that returns `Promise<T>`.              |
| [`ZSupplierMaybe<T>`](./supplier.mts)           | Type alias | Either a value of type `T` or a `ZSupplier<T>`.                  |

## Usage

```ts
import type {
  ZSupplier,
  ZSupplierAsync,
  ZSupplierMaybe,
} from "@zthun/helpful-fn";

const supplyName: ZSupplier<string> = () => "Ada";
const supplyNameAsync: ZSupplierAsync<string> = async () => "Ada";
const nameOrSupplier: ZSupplierMaybe<string> = supplyName;
```

```ts
import type { ZBiFunction, ZConsumer, ZFunctionMaybe } from "@zthun/helpful-fn";

const greet: ZConsumer<string> = (name) => console.log(`Hello, ${name}`);
const repeat: ZBiFunction<string, string, number> = (text, count) =>
  text.repeat(count);
const defaultLabel: ZFunctionMaybe<string, number> = "Guest";
const numberedLabel: ZFunctionMaybe<string, number> = (id) => `Guest ${id}`;
```
