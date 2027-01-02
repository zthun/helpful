import type { IZFilterMetadata, IZFilterOperator } from "./filter-subject.mjs";

export enum ZOperatorConstant {
  True = "true",
  False = "false",
}

/**
 * Represents a constant value filter.
 */
export type IZFilterConstant = IZFilterOperator<ZOperatorConstant>;

export class ZFilterConstantBuilder {
  /**
   * The __type__ identifier for an {@link IZFilterConstant} object.
   */
  public static readonly Type = "constant";

  private _filter: IZFilterConstant;

  public constructor(value = true) {
    this._filter = {
      __type__: ZFilterConstantBuilder.Type,
      operator: value ? ZOperatorConstant.True : ZOperatorConstant.False,
    };
  }

  public operator(val: ZOperatorConstant): this {
    this._filter.operator = val;
    return this;
  }

  public true = this.operator.bind(this, ZOperatorConstant.True);

  public false = this.operator.bind(this, ZOperatorConstant.False);

  public build() {
    return { ...this._filter };
  }
}

export const ZOperatorsConstant = Object.values(ZOperatorConstant);

export function isConstantOperator(
  candidate: string | null | undefined,
): candidate is ZOperatorConstant {
  return (
    candidate === ZOperatorConstant.True ||
    candidate === ZOperatorConstant.False
  );
}

export function isConstantFilter(
  filter: IZFilterMetadata | null | undefined,
): filter is IZFilterConstant {
  return filter?.__type__ === ZFilterConstantBuilder.Type;
}
