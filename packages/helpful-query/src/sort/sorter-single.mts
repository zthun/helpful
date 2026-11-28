import type { IZSort } from "./sort.mjs";
import { ZSortBuilder, ZSortDirection } from "./sort.mjs";
import type { IZSorter } from "./sorter.mjs";

/**
 * Represents a sorter that simulates a single sort at a time.
 */
export class ZSorterSingle implements IZSorter {
  private _sorted: IZSort | undefined;

  /**
   * Initializes a new instance of this object.
   *
   * @param initial -
   *        The initial sort list.
   */
  public constructor(initial: IZSort[] = []) {
    [this._sorted] = initial;
  }

  /**
   * Returns the one-based position of a matching subject.
   *
   * @param subject -
   *        The subject to look up.
   *
   * @returns
   *        1 if the subject matches the stored subject, or -1 otherwise. When
   *        both the stored subject and this argument are undefined, returns 1.
   */
  public index(subject?: string): number {
    return this._sorted?.subject === subject ? 1 : -1;
  }

  /**
   * Returns the direction for the requested subject.
   *
   * @param subject -
   *        The subject to look up.
   *
   * @returns
   *        The direction of the matching criterion, or undefined if none matches.
   */
  public sorted(subject?: string): ZSortDirection | undefined {
    return this._sorted && this._sorted.subject === subject
      ? this._sorted.direction
      : undefined;
  }

  /**
   * Cycles a subject through ascending, descending, and unsorted states.
   * Choosing a different subject starts a new ascending sort.
   *
   * @param subject -
   *        The subject to sort. Omit it to sort by the whole item.
   *
   * @returns
   *        An array containing the active criterion, or an empty array.
   */
  public sort(subject?: string): IZSort[] {
    this._sorted = this._sorted?.subject === subject ? this._sorted : undefined;

    if (!this._sorted) {
      [this._sorted] = new ZSortBuilder().ascending(subject).build();
    } else if (this._sorted.direction === ZSortDirection.Descending) {
      this._sorted = undefined;
    } else {
      [this._sorted] = new ZSortBuilder().descending(subject).build();
    }

    return this._sorted ? [this._sorted] : [];
  }
}
