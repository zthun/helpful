# Helpful Reflection

Use `@ZTag` to mark classes, methods, or properties with a name and
`isTagged` to check for that name at runtime. The lookup also finds tags
inherited from a base class.

## Installation

```sh
# NPM
npm install @zthun/helpful-reflection
# Yarn
yarn add @zthun/helpful-reflection
```

Enable `experimentalDecorators` in TypeScript to use the legacy decorator syntax
shown below.

## Features

Import the public exports in these guides from `@zthun/helpful-reflection`. Use
`import type` for type-only exports.

| Feature                    | Description                                                        |
| -------------------------- | ------------------------------------------------------------------ |
| [tag](./src/tag/README.md) | Attach named tags to classes or members and query them at runtime. |

## Usage

```ts
import { isTagged, ZTag } from "@zthun/helpful-reflection";

@ZTag("entity")
class User {}

isTagged("entity", User); // true
```

For instance members, pass the prototype and the member name. For static
members, pass the constructor and the member name.

```ts
class Account {
  @ZTag("hidden")
  internalId = 0;
}

isTagged("hidden", Account.prototype, "internalId"); // true
```
