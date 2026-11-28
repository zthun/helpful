import type { IZDeserialize } from "@zthun/helpful-fn";
import { peel, peelBetween } from "@zthun/helpful-fn";
import { trim, trimStart } from "lodash-es";

import type { IZSort } from "./sort.mjs";
import { ZSortBuilder, ZSortDirections } from "./sort.mjs";

/**
 * Parses sort expressions into a list of {@link IZSort} criteria.
 */
export class ZSortDeserialize implements IZDeserialize<IZSort[]> {
  /**
   * Parses sort expressions such as `asc(name)` or `(asc(name), desc(age))`.
   *
   * @param candidate -
   *        The serialized sort string.
   *
   * @returns
   *        The criteria in the order they appeared in the string.
   *
   * @throws
   *        An error if a direction or a nonempty subject cannot be parsed.
   */
  public deserialize(candidate: string): IZSort[] {
    // A sort candidate can be fully between parens to allow for multi sort
    // or can just be a single sort.
    const [_candidate, rest] = peelBetween(trim(candidate), "(", ")");
    const $candidate = _candidate == null ? rest : _candidate;
    let builder = new ZSortBuilder();

    let remaining = $candidate;

    while (remaining) {
      const strippedSort = this._parseSort(remaining);
      const [sort] = strippedSort;
      [, remaining] = strippedSort;
      builder = builder.sort(sort);
      remaining = trimStart(remaining, ", ");
    }

    return builder.build();
  }

  private _parseSort(candidate: string): [IZSort, string] {
    const [direction, rest] = peel(candidate, ZSortDirections);

    if (direction == null) {
      throw new Error(`Cannot determine sort direction at ${candidate}`);
    }

    const peeledSubject = peelBetween(rest, "(", ")");
    let [subject] = peeledSubject;
    const [, remainingSortsToParse] = peeledSubject;

    if (subject == null) {
      throw new Error(`Cannot determine sort subject at ${rest}.`);
    }

    subject = trim(subject);

    if (!subject) {
      throw new Error(`Cannot determine sort subject at ${rest}.`);
    }

    return [{ direction, subject }, remainingSortsToParse];
  }
}
