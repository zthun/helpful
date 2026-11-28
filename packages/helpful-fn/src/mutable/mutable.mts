/**
 * Removes readonly modifiers from the top-level properties of a type.
 */
export type ZMutable<T> = {
  -readonly [K in keyof T]: T[K];
};

/**
 * Removes readonly modifiers from the selected keys of a type.
 */
export type ZMutableKeys<T, K extends keyof T> = Omit<T, K> & {
  -readonly [P in K]: T[P];
};
