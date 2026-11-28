# Pick

[Back to Helpful Functions](../../README.md)

Copy selected enumerable own string-keyed properties into a new object.

## Exports

| Export                             | Kind       | Description                                                                                                               |
| ---------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| [`PickPredicate`](./pick.mts)      | Type alias | Predicate type receiving a key and its value and returning a boolean.                                                     |
| [`PickResult<T>`](./pick.mts)      | Type alias | Result type declared as `Partial<T> \| null \| undefined`; the current pick functions return an object.                   |
| [`pickBy`](./pick.mts)             | Function   | `pickBy(predicate, target)` copies entries whose key and value satisfy the predicate. Does not mutate the target.         |
| [`pickDefined`](./pick.mts)        | Function   | `pickDefined(target)` keeps values other than null and undefined, including zero, false, and empty strings.               |
| [`pickDataAttributes`](./pick.mts) | Function   | `pickDataAttributes(target)` keeps keys beginning with `data-`.                                                           |
| [`pickEvents`](./pick.mts)         | Function   | `pickEvents(target)` keeps keys beginning with `on`. It checks the key prefix without validating the value as a function. |

## Usage

```ts
import { pickDataAttributes, pickDefined } from "@zthun/helpful-fn";

pickDefined({ name: "Ada", age: null, active: false });
// { name: "Ada", active: false }
pickDataAttributes({ "data-id": "123", title: "Example" });
// { "data-id": "123" }
```
