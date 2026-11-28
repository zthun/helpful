import type { IZDeserialize } from "./deserialize.mjs";

/**
 * A deserializer that deserializes a JSON string.
 */
export class ZDeserializeJson<T> implements IZDeserialize<T> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _schema -
   *        An optional type guard for the parsed JSON value.
   */
  public constructor(private _schema?: (k: any) => k is T) {}

  /**
   * Parses JSON and checks it against the optional type guard.
   *
   * @param candidate -
   *        The JSON text to parse.
   *
   * @returns
   *        The parsed value.
   *
   * @throws
   *        A `SyntaxError` for invalid JSON, or an error if the type guard
   *        rejects the parsed value.
   */
  public deserialize(candidate: string): T {
    const parsed = JSON.parse(candidate);

    if (this._schema && !this._schema(parsed)) {
      throw new Error(
        "The parsed JSON does not conform to the given schema requirement",
      );
    }

    return parsed;
  }
}
