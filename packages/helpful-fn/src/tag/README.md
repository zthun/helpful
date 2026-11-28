# Tag

[Back to Helpful Functions](../../README.md)

Tag template literals with language names for editor syntax highlighting.

## Exports

| Export                                                     | Kind     | Description                                                                                          |
| ---------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------- |
| [`tag`](./tag.mts)                                         | Function | Template tag that combines literal segments and expressions into a string using `String` conversion. |
| [`html`](./tag.mts), [`css`](./tag.mts)                    | Function | Aliases of `tag` for HTML and CSS template literals.                                                 |
| [`js`](./tag.mts), [`javascript`](./tag.mts)               | Function | Aliases of `tag` for JavaScript template literals.                                                   |
| [`md`](./tag.mts), [`markdown`](./tag.mts)                 | Function | Aliases of `tag` for Markdown template literals.                                                     |
| [`ts`](./tag.mts), [`typescript`](./tag.mts)               | Function | Aliases of `tag` for TypeScript template literals.                                                   |
| [`sh`](./tag.mts), [`bash`](./tag.mts), [`zsh`](./tag.mts) | Function | Aliases of `tag` for shell template literals.                                                        |

Language aliases behave identically at runtime. Editor highlighting depends on
the installed editor extensions. Expressions are interpolated directly; the HTML
tag does not escape or sanitize values.

## Usage

```ts
import { css, html } from "@zthun/helpful-fn";

const name = "Ada";
const markup = html`<p>Hello ${name}</p>`; // "<p>Hello Ada</p>"
const styles = css`
  p {
    color: blue;
  }
`;
```
