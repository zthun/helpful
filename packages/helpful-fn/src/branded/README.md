# Branded Types

Distinguish TypeScript values that share an underlying type, such as user IDs
and order IDs that are both strings.

## Exports

| Export                      | Kind       | Description                                       |
| --------------------------- | ---------- | ------------------------------------------------- |
| [`ZBranded`](./branded.mts) | Type alias | Adds a compile-time marker to an underlying type. |

## Usage

```ts
import type { ZBranded } from "@zthun/helpful-fn";

type UserId = ZBranded<string, "UserId">;
type OrderId = ZBranded<string, "OrderId">;

const userId = "user-123" as UserId;
const orderId = "order-456" as OrderId;
```

The two brands are incompatible with each other, and either value can still be
used as a `string`. The assertion only affects TypeScript's type checking.
