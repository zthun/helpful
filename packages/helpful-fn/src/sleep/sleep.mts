/**
 * Waits for a timer without blocking the calling thread.
 *
 * @param ms -
 *        The requested delay in milliseconds. Defaults to zero.
 *
 * @returns
 *        A promise that resolves when the timer fires.
 */
export function sleep(ms?: number): Promise<void>;

/**
 * Delivers a value after a timer fires.
 *
 * @param ms -
 *        The total number of milliseconds to sleep.
 * @param val -
 *        The value to resolve with.
 * @typeParam T -
 *        The type of value that will be resolved.
 *
 * @returns
 *        A promise that resolves with `val` when the timer fires. If `val`
 *        is a promise, the result adopts its fulfillment or rejection.
 */
export function sleep<T>(ms: number, val: T): Promise<T>;

/**
 * Schedules a timer without blocking the calling thread.
 *
 * @param ms -
 *        The requested delay in milliseconds. Defaults to zero.
 * @param val -
 *        The optional result to deliver when the timer fires.
 * @typeParam T -
 *        The type of value that will be resolved.
 *
 * @returns
 *        A promise that resolves with `val` or follows its rejection if
 *        `val` is a rejected promise.
 */
export function sleep<T>(
  ms = 0,
  val: T | undefined = undefined,
): Promise<T | undefined> {
  return new Promise<T | undefined>((resolve) =>
    setTimeout(() => resolve(val), ms),
  );
}
