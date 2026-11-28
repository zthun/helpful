import type { IZSerialize } from "./serialize.mjs";

/**
 * Represents a serializer that serializes anything to a JSON string.
 */
export class ZSerializeJson implements IZSerialize<any> {
  /**
   * Serializes a value as JSON using two-space indentation.
   *
   * @param candidate -
   *        The value to serialize.
   *
   * @returns
   *        The JSON text, or undefined if JSON.stringify produces no value.
   *
   * @throws
   *        A `TypeError` for circular references or unsupported BigInt values.
   */
  public serialize(candidate: any): string | undefined {
    return JSON.stringify(candidate, undefined, 2);
  }
}
