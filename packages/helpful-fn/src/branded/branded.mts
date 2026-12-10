/**
 * Adds a compile-time brand to a value of type `T`.
 */
export type ZBranded<T, B> = T & { __brand: B };
