import { get } from "lodash-es";

import type { IZDataMatch } from "../match/data-match.mjs";
import type { IZFilter } from "./filter.mjs";
import { ZBinaryComparators } from "./filter-binary.mjs";
import {
  isCollectionFilter,
  ZCollectionComparators,
} from "./filter-collection.mjs";
import { isConstantFilter, ZOperatorConstant } from "./filter-constant.mjs";
import type { IZFilterLogic } from "./filter-logic.mjs";
import { isLogicFilter, ZOperatorLogic } from "./filter-logic.mjs";
import type { IZFilterSubject } from "./filter-subject.mjs";
import { isUnaryFilter, ZUnaryComparators } from "./filter-unary.mjs";

/**
 * Tests data items against filter expressions.
 *
 * Field tests resolve paths such as `person.id`. Constants return their result
 * without reading the item. Logical groups require every clause to match for
 * `and` and at least one clause to match for `or`.
 *
 * @typeParam TData -
 *        The type of data being filtered.
 */
export class ZDataFilterFields<TData> implements IZDataMatch<TData, IZFilter> {
  private _matchLogicFilter(data: TData, filter: IZFilterLogic): boolean {
    return filter.operator === ZOperatorLogic.And
      ? filter.clauses.every((f) => this.match(data, f))
      : filter.clauses.some((f) => this.match(data, f));
  }

  private _matchSubjectFilter<T extends string, F extends IZFilterSubject<T>>(
    data: TData,
    filter: F,
    comparators: Record<T, (d: any, v?: any) => boolean>,
    value?: any,
  ) {
    const comparator = comparators[filter.operator];
    const compareAgainst = filter.subject
      ? get(data, filter.subject, null)
      : data;
    return comparator(compareAgainst, value);
  }

  /**
   * Evaluates the filter against an object field or the entire data item.
   *
   * @param data -
   *        The value to test.
   * @param filter -
   *        The expression to evaluate. An empty subject selects the entire value.
   *
   * @returns
   *        Whether the data satisfies the filter.
   */
  public match(data: TData, filter: IZFilter): boolean {
    if (isConstantFilter(filter)) {
      return filter.operator === ZOperatorConstant.True;
    }

    if (isLogicFilter(filter)) {
      return this._matchLogicFilter(data, filter);
    }

    if (isCollectionFilter(filter)) {
      return this._matchSubjectFilter(
        data,
        filter,
        ZCollectionComparators,
        filter.values,
      );
    }

    if (isUnaryFilter(filter)) {
      return this._matchSubjectFilter(data, filter, ZUnaryComparators);
    }

    return this._matchSubjectFilter(
      data,
      filter,
      ZBinaryComparators,
      filter.value,
    );
  }
}
