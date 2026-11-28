import { get } from "lodash-es";

import type { IZDataMatch } from "../match/data-match.mjs";

/**
 * Represents a data match where the data qualifies if any fields contain the search text.
 */
export class ZDataSearchFields<TData extends object> implements IZDataMatch<
  TData,
  string
> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _fields -
   *        The field paths to search. Defaults to the object’s enumerable
   *        own string keys.
   */
  public constructor(private _fields?: string[]) {}

  /**
   * Searches the configured fields for a case-insensitive substring.
   *
   * @param data -
   *        The object whose field values are searched.
   * @param filter -
   *        The substring to find.
   *
   * @returns
   *        Whether a field contains the search text. Falsy field values are
   *        treated as empty strings.
   */
  public match(data: TData, filter: string): boolean {
    const _fields = this._fields || Object.keys(data);
    const _filter = filter.toUpperCase();

    return _fields.some((field) => {
      const value = `${get(data, field) || ""}`.toUpperCase();
      return value.indexOf(_filter) >= 0;
    });
  }
}
