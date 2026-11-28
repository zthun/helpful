# Filter

[Back to Helpful Query](../../README.md)

Build, evaluate, serialize, and parse filters for object fields or whole values.

## Exports

| Export                                                 | Kind       | Description                                                                                                                                                                                                                                       |
| ------------------------------------------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`IZFilter`](./filter.mts)                             | Type alias | Union of binary, collection, logic, and unary filter shapes.                                                                                                                                                                                      |
| [`IZFilterMetadata`](./filter-subject.mts)             | Interface  | Base interface containing the `__type__` discriminator.                                                                                                                                                                                           |
| [`IZFilterOperator<TOperator>`](./filter-subject.mts)  | Interface  | Extends filter metadata with an `operator`.                                                                                                                                                                                                       |
| [`IZFilterSubject<TOperator>`](./filter-subject.mts)   | Interface  | Extends the operator interface with a string `subject` field path.                                                                                                                                                                                |
| [`ZOperatorFilter`](./filter.mts)                      | Type alias | Union of all filter operator enum types.                                                                                                                                                                                                          |
| [`ZOperatorsFilter`](./filter.mts)                     | Constant   | Combined array of all supported filter operators.                                                                                                                                                                                                 |
| [`IZFilterBinary`](./filter-binary.mts)                | Interface  | Subject filter with a single comparison `value`.                                                                                                                                                                                                  |
| [`ZOperatorBinary`](./filter-binary.mts)               | Enum       | Binary operators: `Equal` (`eq`), `NotEqual` (`neq`), `LessThanEqualTo` (`lteq`), `LessThan` (`lt`), `GreaterThanEqualTo` (`gteq`), `GreaterThan` (`gt`), `Like` (`like`), `StartsWith` (`sw`), and `EndsWith` (`ew`).                            |
| [`ZOperatorsBinary`](./filter-binary.mts)              | Constant   | Array of binary operator values.                                                                                                                                                                                                                  |
| [`ZFilterBinaryBuilder`](./filter-binary.mts)          | Class      | Sets `subject`, `value`, and `operator`. Fluent shortcuts are `equal`, `notEqual`, `lessThan`, `lessThanEqualTo`, `greaterThan`, `greaterThanEqualTo`, `like`, `startsWith`, and `endsWith`. `build()` returns a shallow copy with type `binary`. |
| [`isBinaryFilter`](./filter-binary.mts)                | Function   | Type guard checking the `binary` discriminator; does not validate the entire filter shape.                                                                                                                                                        |
| [`isBinaryOperator`](./filter-binary.mts)              | Function   | Type guard checking membership in the binary operator values.                                                                                                                                                                                     |
| [`ZBinaryComparators`](./filter-binary.mts)            | Constant   | Map from binary operators to comparison functions. Equality is strict; text containment, prefix, and suffix comparisons stringify values and are case-sensitive.                                                                                  |
| [`IZFilterCollection`](./filter-collection.mts)        | Interface  | Subject filter with an array of comparison `values`.                                                                                                                                                                                              |
| [`ZOperatorCollection`](./filter-collection.mts)       | Enum       | Collection operators: `In` (`in`) and `NotIn` (`not-in`).                                                                                                                                                                                         |
| [`ZOperatorsCollection`](./filter-collection.mts)      | Constant   | Array of collection operator values.                                                                                                                                                                                                              |
| [`ZFilterCollectionBuilder`](./filter-collection.mts)  | Class      | Sets `subject`, `values`, and `operator`; adds one value with `value`; selects an operator with `in` or `notIn`. `build()` returns a JSON copy with type `collection`.                                                                            |
| [`isCollectionFilter`](./filter-collection.mts)        | Function   | Type guard checking the `collection` discriminator.                                                                                                                                                                                               |
| [`isCollectionOperator`](./filter-collection.mts)      | Function   | Type guard checking membership in the collection operator values.                                                                                                                                                                                 |
| [`ZCollectionComparators`](./filter-collection.mts)    | Constant   | Map of membership functions using array `indexOf` to find the data value.                                                                                                                                                                         |
| [`IZFilterLogic`](./filter-logic.mts)                  | Interface  | Composite filter with an operator and child `clauses`.                                                                                                                                                                                            |
| [`ZOperatorLogic`](./filter-logic.mts)                 | Enum       | Logic operators: `And` (`and`) and `Or` (`or`).                                                                                                                                                                                                   |
| [`ZOperatorsLogic`](./filter-logic.mts)                | Constant   | Array of logic operator values.                                                                                                                                                                                                                   |
| [`ZFilterLogicBuilder`](./filter-logic.mts)            | Class      | Sets `operator` or uses `and` and `or`; adds a `clause` or replaces `clauses`. `build()` returns a shallow copy with type `logic`, sharing the clauses array.                                                                                     |
| [`isLogicFilter`](./filter-logic.mts)                  | Function   | Type guard checking the `logic` discriminator.                                                                                                                                                                                                    |
| [`isLogicOperator`](./filter-logic.mts)                | Function   | Type guard checking membership in the logic operator values.                                                                                                                                                                                      |
| [`IZFilterUnary`](./filter-unary.mts)                  | Type alias | Subject filter that tests a value without a separate comparison value.                                                                                                                                                                            |
| [`ZOperatorUnary`](./filter-unary.mts)                 | Enum       | Unary operators: `IsNull` (`null`) and `IsNotNull` (`is-not-null`).                                                                                                                                                                               |
| [`ZOperatorsUnary`](./filter-unary.mts)                | Constant   | Array of unary operator values.                                                                                                                                                                                                                   |
| [`ZFilterUnaryBuilder`](./filter-unary.mts)            | Class      | Sets `subject` and `operator`, or uses `isNull` and `isNotNull`. `build()` returns a shallow copy with type `unary`.                                                                                                                              |
| [`isUnaryFilter`](./filter-unary.mts)                  | Function   | Type guard checking the `unary` discriminator.                                                                                                                                                                                                    |
| [`isUnaryOperator`](./filter-unary.mts)                | Function   | Type guard checking membership in the unary operator values.                                                                                                                                                                                      |
| [`ZUnaryComparators`](./filter-unary.mts)              | Constant   | Map of nullish checks: null and undefined both match `IsNull`.                                                                                                                                                                                    |
| [`ZDataFilterFields<TData>`](./data-filter-fields.mts) | Class      | `match(data, filter)` evaluates filters. A nonempty subject is resolved as a field path; an empty subject targets the whole value. Logic clauses recurse using every clause for AND or any clause for OR.                                         |
| [`ZFilterSerialize`](./filter-serialize.mts)           | Class      | `serialize(filter)` outputs operator expressions such as `eq(name, "Ada")`; null, undefined, or unrecognized filter types return undefined.                                                                                                       |
| [`ZFilterDeserialize`](./filter-deserialize.mts)       | Class      | `deserialize(text)` parses an operator expression into a filter and throws on syntax errors or trailing text.                                                                                                                                     |

Expressions use `operator(subject, value)` for binary filters,
`operator(subject, value1, value2)` for collection filters, `operator(subject)`
for unary filters, and `and(filter1, filter2)` or `or(filter1, filter2)` for
logic. Binary and collection values are parsed as JSON.

The parser splits binary and collection arguments on commas, so values
containing commas, including JSON arrays and objects, are not generally safe to
round-trip. Use object builders when values require those structures. Filter
guards check the `__type__` discriminator rather than validating every field.

## Usage

```ts
import {
  ZDataFilterFields,
  ZFilterBinaryBuilder,
  ZFilterLogicBuilder,
  ZFilterDeserialize,
  ZFilterSerialize,
} from "@zthun/helpful-query";

const name = new ZFilterBinaryBuilder()
  .subject("name")
  .equal()
  .value("Ada")
  .build();
const age = new ZFilterBinaryBuilder()
  .subject("age")
  .greaterThanEqualTo()
  .value(18)
  .build();
const filter = new ZFilterLogicBuilder().and().clause(name).clause(age).build();
new ZDataFilterFields().match({ name: "Ada", age: 30 }, filter); // true
const text = new ZFilterSerialize().serialize(filter);
// 'and(eq(name, "Ada"), gteq(age, 18))'
const parsed = new ZFilterDeserialize().deserialize(text!);
```
