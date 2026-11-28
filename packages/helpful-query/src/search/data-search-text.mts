import type { IZDataMatch } from "../match/data-match.mjs";

/**
 * Searches the string representation of a value.
 */
export class ZDataSearchText implements IZDataMatch<any, string> {
  /**
   * Checks whether the value contains the search text, ignoring case.
   *
   * @param data -
   *        The value to convert to a string.
   * @param filter -
   *        The substring to find.
   *
   * @returns
   *        Whether the string representation contains the search text.
   */
  public match(data: any, filter: string): boolean {
    const _filter = filter.toUpperCase();
    return `${data}`.toUpperCase().indexOf(_filter) >= 0;
  }
}
