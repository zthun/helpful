/**
 * A zero-argument function that supplies a value.
 *
 * @typeParam T -
 *        The supplied value type.
 */
export type ZSupplier<T> = () => T;

/**
 * A zero-argument function that returns a promise for the supplied value.
 *
 * @typeParam T -
 *        The resolved value type.
 */
export type ZSupplierAsync<T> = ZSupplier<Promise<T>>;

/**
 * Either a value or a zero-argument function that supplies it.
 *
 * @typeParam T -
 *        The value type.
 */
export type ZSupplierMaybe<T> = ZSupplier<T> | T;
