/**
 * Deletes a property in place if its current value is undefined.
 *
 * @param obj -
 *        The object to mutate.
 * @param property -
 *        The key to check and delete.
 */
export function purge<T>(obj: T, property: keyof T) {
  if (obj[property] === undefined) {
    delete obj[property];
  }
}
