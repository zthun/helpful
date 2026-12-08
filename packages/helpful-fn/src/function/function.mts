/**
 * A function that takes one argument and returns a result.
 *
 * @typeParam T -
 *        The result type.
 * @typeParam A -
 *        The argument type.
 */
export type ZFunction<T, A> = (a: A) => T;

/**
 * A function that takes one argument and returns a promise for the result.
 *
 * @typeParam T -
 *        The resolved result type.
 * @typeParam A -
 *        The argument type.
 */
export type ZFunctionAsync<T, A> = ZFunction<Promise<T>, A>;

/**
 * Either a result value or a function that takes one argument and returns it.
 *
 * @typeParam T -
 *        The result type.
 * @typeParam A -
 *        The argument type when a function is provided.
 */
export type ZFunctionMaybe<T, A> = ZFunction<T, A> | T;

/**
 * A function that takes two arguments and returns a result.
 *
 * @typeParam T -
 *        The result type.
 * @typeParam A1 -
 *        The first argument type.
 * @typeParam A2 -
 *        The second argument type.
 */
export type ZBiFunction<T, A1, A2> = (a1: A1, a2: A2) => T;

/**
 * A function that takes two arguments and returns a promise for the result.
 *
 * @typeParam T -
 *        The resolved result type.
 * @typeParam A1 -
 *        The first argument type.
 * @typeParam A2 -
 *        The second argument type.
 */
export type ZBiFunctionAsync<T, A1, A2> = ZBiFunction<Promise<T>, A1, A2>;

/**
 * Either a result value or a function that takes two arguments and returns it.
 *
 * @typeParam T -
 *        The result type.
 * @typeParam A1 -
 *        The first argument type when a function is provided.
 * @typeParam A2 -
 *        The second argument type when a function is provided.
 */
export type ZBiFunctionMaybe<T, A1, A2> = ZBiFunction<T, A1, A2> | T;
