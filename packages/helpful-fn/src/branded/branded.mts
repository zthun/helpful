type ZBrand<B> = { __brand: B };

/**
 * Adds a compile-time brand to a value of type `T`.
 */
export type ZBranded<T, B> = T & ZBrand<B>;
