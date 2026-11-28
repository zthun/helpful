# Window

[Back to Helpful React](../../README.md)

Access the global object through an overridable React context.

## Exports

| Export                                          | Kind     | Description                                                                                                 |
| ----------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| [`ZWindowServiceContext`](./window-service.mts) | Function | Context of type `typeof globalThis`, defaulting to the helpful-fn `$global` object.                         |
| [`useWindowService`](./window-service.mts)      | Function | Returns the current context value, allowing consumers to use browser services through an injectable object. |

The default is `globalThis`. Browser-specific properties such as `location`
require a browser runtime or a provider supplying those properties.

## Usage

```ts
import { createElement } from "react";
import { useWindowService } from "@zthun/helpful-react";

export function CurrentLocation() {
  const windowService = useWindowService();
  return createElement("span", null, windowService.location.href);
}
```
