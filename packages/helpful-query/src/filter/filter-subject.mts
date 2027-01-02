/**
 * Metadata shared by all filter types.
 */
export interface IZFilterMetadata {
  /**
   * The filter kind used by type guards to identify its shape.
   */
  __type__: string;
}

/**
 * Represents a filter that contains a given operator.
 *
 * @typeParam TOperator -
 *        The type of the operator.
 */
export interface IZFilterOperator<TOperator> extends IZFilterMetadata {
  /**
   * The operation to evaluate, such as `true`, `null`, or `and`.
   */
  operator: TOperator;
}

/**
 * A filter that tests a field or the entire data item.
 */
export interface IZFilterSubject<
  TOperator,
> extends IZFilterOperator<TOperator> {
  /**
   * The field path to test, or an empty string to test the item itself.
   */
  subject: string;
}
