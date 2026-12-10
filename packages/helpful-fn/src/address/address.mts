import { ZCountryCode } from "./country-code.mjs";

/**
 * Represents a location on Earth.
 */
export interface IZAddress {
  /**
   * The street number.  
   *
   * If the street contains multiple lines, separate them
   * with a newline character.
   *
   * The street number may point to an apartment or shopping
   * center, by which you can include the unit number.
   */
  street?: string;

  /**
   * The name of the locality that the street exists in.
   *
   * This is also know as the city or municipality.
   *
   * These names are government level and are on an equal level
   * to that of the postal code.
   */
  locality?: string;

  /**
   * The postal code.
   *
   * Postal codes are normally for mailing systems and are
   * on an equal level to the city.  They identify area or
   * routing destinations.
   */
  postal?: string;

  /**
   * The region where the locality is contained.
   *
   * This is also known as a state or province. It identifies
   * an administrative or governmental subdivision.
   */
  region?: string;

  /**
   * The country where the region resides.
   *
   * Identifies the sovereign nation.
   */
  country?: ZCountryCode;
}

/**
 * A builder for an address.
 */
export class ZAddressBuilder {
  private _address: IZAddress = {};

  public street(value: string | undefined): this {
    this._address.street = value;
    return this;
  }

  public locality(value: string | undefined): this {
    this._address.locality = value;
    return this;
  }

  public city = this.locality;

  public postal(value: string | undefined): this {
    this._address.postal = value;
    return this;
  }

  public zip = this.postal;

  public region(value: string | undefined): this {
    this._address.region = value;
    return this;
  }

  public state = this.region;
  public province = this.region;

  public country(value: ZCountryCode | undefined): this {
    this._address.country = value;
    return this;
  }

  public copy(other: IZAddress) {
    this._address = structuredClone(other);
    return this;
  }

  /**
   * Sample fake address for test data.
   *
   * Sets the full address to the famous fake
   * location of:
   *
   * 221B Baker Street
   * London, Greater London, NW1 6XE
   * United Kingdom
   *
   * @returns
   *      This object.
   */
  public holmes() {
    return this.street("221B Baker Street")
      .locality("London")
      .region("Greater London")
      .postal("NW1 6XE")
      .country(ZCountryCode.UnitedKingdom);
  }

  public build(): IZAddress {
    return structuredClone(this._address);
  }
}
