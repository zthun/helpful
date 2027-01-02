import type { IZFilterMetadata, IZFilterOperator } from "./filter-subject.mjs";

/** Operators that return the same result for every item. */
export enum ZOperatorConstant {
  /** Matches every item. Serialized as `true()`. */
  True = "true",
  /** Matches no items. Serialized as `false()`. */
  False = "false",
}

/**
 * A filter whose operator determines the result without a subject or value.
 */
export type IZFilterConstant = IZFilterOperator<ZOperatorConstant>;

/**
 * Builds a filter that always matches or always fails.
 *
 * Use `true()` as a placeholder for an optional clause in an `and` filter
 * and `false()` for an optional clause in an `or` filter.
 */
export class ZFilterConstantBuilder {
  /**
   * The __type__ identifier for an {@link IZFilterConstant} object.
   */
  public static readonly Type = "constant";

  private _filter: IZFilterConstant;

  /**
   * Initializes a new instance of this object.
   *
   * @param value -
   *        The initial result for every item. Defaults to `true`.
   */
  public constructor(value = true) {
    this._filter = {
      __type__: ZFilterConstantBuilder.Type,
      operator: value ? ZOperatorConstant.True : ZOperatorConstant.False,
    };
  }

  /**
   * Sets the result for subsequent filters.
   *
   * @param val -
   *        The constant operator to use.
   *
   * @returns
   *        This builder.
   */
  public operator(val: ZOperatorConstant): this {
    this._filter.operator = val;
    return this;
  }

  /** Selects the operator that matches every item and returns this builder. */
  public true = this.operator.bind(this, ZOperatorConstant.True);

  /** Selects the operator that matches no items and returns this builder. */
  public false = this.operator.bind(this, ZOperatorConstant.False);

  /** Returns a snapshot that later changes to this builder do not affect. */
  public build() {
    return { ...this._filter };
  }
}

/** Constant operator names without the parentheses used in expressions. */
export const ZOperatorsConstant = Object.values(ZOperatorConstant);

/**
 * Checks a constant operator name.
 *
 * @param candidate -
 *        The name to check, without parentheses.
 *
 * @returns
 *        Whether the name is `true` or `false`.
 */
export function isConstantOperator(
  candidate: string | null | undefined,
): candidate is ZOperatorConstant {
  return (
    candidate === ZOperatorConstant.True ||
    candidate === ZOperatorConstant.False
  );
}

/**
 * Narrows a filter to {@link IZFilterConstant} by its type tag.
 *
 * @param filter -
 *        The filter to inspect.
 *
 * @returns
 *        Whether the filter has the `constant` type tag.
 */
export function isConstantFilter(
  filter: IZFilterMetadata | null | undefined,
): filter is IZFilterConstant {
  return filter?.__type__ === ZFilterConstantBuilder.Type;
}
