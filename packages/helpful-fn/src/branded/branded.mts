/**
 * Adds a compile-time brand to a value of type `T`.
 *
 * Use distinct brand types to distinguish values that share the same underlying
 * type. This type alias has no runtime effect.
 *
 * @typeParam T -
 *        The underlying value type.
 * @typeParam B -
 *        The type that identifies the brand.
 */
export type ZBranded<T, B> = T & {
  /** The marker used by TypeScript to distinguish brands. */
  __brand: B;
};
