import type { ZBiFunction, ZFunction } from "./function.mjs";

/**
 * A function that takes one argument and is called for its side effects.
 *
 * @typeParam A -
 *        The argument type.
 */
export type ZConsumer<A> = ZFunction<void, A>;

/**
 * A function that takes one argument and returns a promise that resolves when
 * the operation completes.
 *
 * @typeParam A -
 *        The argument type.
 */
export type ZConsumerAsync<A> = ZFunction<Promise<void>, A>;

/**
 * A function that takes two arguments and is called for its side effects.
 *
 * @typeParam A1 -
 *        The first argument type.
 * @typeParam A2 -
 *        The second argument type.
 */
export type ZBiConsumer<A1, A2> = ZBiFunction<void, A1, A2>;

/**
 * A function that takes two arguments and returns a promise that resolves when
 * the operation completes.
 *
 * @typeParam A1 -
 *        The first argument type.
 * @typeParam A2 -
 *        The second argument type.
 */
export type ZBiConsumerAsync<A1, A2> = ZBiFunction<Promise<void>, A1, A2>;
