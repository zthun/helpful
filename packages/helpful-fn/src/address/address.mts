import { ZCountryCode } from "./country-code.mjs";

/**
 * Represents a postal or street address with optional components.
 */
export interface IZAddress {
  /**
   * The street address, including the building number and unit when applicable.
   * Separate multiple address lines with newline characters.
   */
  street?: string;

  /**
   * The city, town, or municipality.
   */
  locality?: string;

  /**
   * The postal code as text, including any leading zeros, letters, or separators.
   */
  postal?: string;

  /**
   * The state, province, or other administrative subdivision.
   */
  region?: string;

  /**
   * The code for the country or territory.
   */
  country?: ZCountryCode;
}

/**
 * Builds a full or partial address with chainable setters.
 *
 * A new builder starts with an empty address. Calling a field setter without
 * an argument sets that field to `undefined`. Aliases write the same field.
 */
export class ZAddressBuilder {
  private _address: IZAddress = {};

  /**
   * Sets the street address.
   *
   * @param value -
   *        The street address, with newlines between lines, or `undefined` to clear it.
   * @returns
   *        This builder.
   */
  public street(value?: string): this {
    this._address.street = value;
    return this;
  }

  /**
   * Sets the locality.
   *
   * @param value -
   *        The city, town, or municipality, or `undefined` to clear it.
   * @returns
   *        This builder.
   */
  public locality(value?: string): this {
    this._address.locality = value;
    return this;
  }

  /** An alias for {@link ZAddressBuilder.locality}. */
  public city = this.locality;
  /** An alias for {@link ZAddressBuilder.locality}. */
  public town = this.locality;
  /** An alias for {@link ZAddressBuilder.locality}. */
  public municipality = this.locality;

  /**
   * Sets the postal code.
   *
   * @param value -
   *        The postal code as text, or `undefined` to clear it.
   * @returns
   *        This builder.
   */
  public postal(value?: string): this {
    this._address.postal = value;
    return this;
  }

  /** An alias for {@link ZAddressBuilder.postal}. */
  public zip = this.postal;

  /**
   * Sets the administrative region.
   *
   * @param value -
   *        The state, province, or other region, or `undefined` to clear it.
   * @returns
   *        This builder.
   */
  public region(value?: string): this {
    this._address.region = value;
    return this;
  }

  /** An alias for {@link ZAddressBuilder.region}. */
  public state = this.region;

  /** An alias for {@link ZAddressBuilder.region}. */
  public province = this.region;

  /**
   * Sets the country or territory code.
   *
   * @param value -
   *        The country code, or `undefined` to clear it.
   * @returns
   *        This builder.
   */
  public country(value?: ZCountryCode): this {
    this._address.country = value;
    return this;
  }

  /**
   * Replaces the current address with an independent copy of another address.
   *
   * @param other -
   *        The address to copy.
   * @returns
   *        This builder.
   */
  public copy(other: IZAddress) {
    this._address = structuredClone(other);
    return this;
  }

  /**
   * Sets the Sherlock Holmes address as sample data for tests and demos.
   *
   * The address is 221B Baker Street, London, Greater London, NW1 6XE,
   * United Kingdom.
   *
   * @returns
   *        This builder.
   */
  public holmes() {
    return this.street("221B Baker Street")
      .locality("London")
      .region("Greater London")
      .postal("NW1 6XE")
      .country(ZCountryCode.UnitedKingdom);
  }

  /**
   * Returns an independent copy of the current address.
   *
   * @returns
   *        A snapshot of the address as it exists when this method is called.
   */
  public build(): IZAddress {
    return structuredClone(this._address);
  }
}
