# Helpful Validation

A basic package that extends
[class-validator](https://www.npmjs.com/package/class-validator) with additional
checks that are not supported natively.

## Installation

```sh
npm install @zthun/helpful-validation class-validator@0
yarn add @zthun/helpful-validation class-validator@0
```

Enable `experimentalDecorators` in TypeScript. Use `class-validator` to run
validation on instances of the decorated class.

## Features

Import the public exports in these guides from `@zthun/helpful-validation`. Use
`import type` for type-only exports.

| Feature                                          | Description                                                       |
| ------------------------------------------------ | ----------------------------------------------------------------- |
| [data-uri](./src/data-uri/README.md)             | Constrain the character length of the data section of a data URI. |
| [other-property](./src/other-property/README.md) | Validate a property against another property on the same object.  |
| [white-space](./src/white-space/README.md)       | Reject strings that are empty or contain only whitespace.         |

## Usage

```ts
import { IsNotWhiteSpace } from "@zthun/helpful-validation";
import { validate } from "class-validator";

class Profile {
  @IsNotWhiteSpace()
  name = "   ";
}

const errors = await validate(new Profile());
errors.map((error) => error.property); // ["name"]
```
