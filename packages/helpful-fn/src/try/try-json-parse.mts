import type { ZNullable, ZOptional } from "../optional/optional.mjs";
import { tryFallback } from "./try-fallback.mjs";

/**
 * Parses JSON text that starts with an object or array delimiter.
 *
 * @param buffer -
 *        The text to parse, beginning with `{` or `[`.
 *
 * @returns
 *        The parsed value, or null for nullish input, any other initial
 *        character, or a parsing error.
 */
export function tryJsonParse<T = unknown>(
  buffer: ZOptional<string>,
): ZNullable<T>;

/**
 * Parses JSON text that starts with an object or array delimiter.
 *
 * @param buffer -
 *        The text to parse, beginning with `{` or `[`.
 * @param fallback -
 *        The value returned for nullish input, any other initial
 *        character, or a parsing error.
 *
 * @returns
 *        The parsed value or the supplied fallback.
 */
export function tryJsonParse<T>(buffer: ZOptional<string>, fallback: T): T;

/**
 * Parses JSON text that starts with an object or array delimiter.
 *
 * @param buffer -
 *        The text to parse, beginning with `{` or `[`.
 * @param fallback -
 *        The value returned for nullish input, any other initial
 *        character, or a parsing error. Defaults to null.
 *
 * @returns
 *        The parsed value or the fallback.
 */
export function tryJsonParse<T = unknown>(
  buffer: ZOptional<string>,
  fallback: ZNullable<T> = null,
): ZNullable<T> {
  if (buffer == null) {
    return fallback;
  }

  // This is not really necessary because it is handled in the
  // JSON.parse method, but this avoids parsing random binary data.
  // If someone tries to read a buffer that's 300MB, there's no point
  // trying to parse it if it's just random binary data.  This can
  // still happen if the first binary character is { or [, but
  // most situations won't have this happen.
  const [firstChar] = buffer;

  if (firstChar !== "{" && firstChar !== "[") {
    return fallback;
  }

  return tryFallback(() => JSON.parse(buffer), fallback);
}
