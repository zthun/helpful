import { describe, expect, it } from "vitest";

import { ZAddressBuilder } from "./address.mjs";
import { ZCountryCode } from "./country-code.mjs";

describe("ZAddressBuilder", () => {
  const createTestTarget = () => new ZAddressBuilder();

  describe("Properties", () => {
    it("should set the street", () => {
      const expected = "2553";
      expect(createTestTarget().street("2553").build().street).toEqual(
        expected,
      );
    });

    it("should set the locality", () => {
      const expected = "San Diego";
      expect(createTestTarget().locality(expected).build().locality).toEqual(
        expected,
      );
    });

    it("should set the region", () => {
      const expected = "Nevada";
      expect(createTestTarget().region(expected).build().region).toEqual(
        expected,
      );
    });

    it("should set the postal code", () => {
      const expected = "24117";
      expect(createTestTarget().postal(expected).build().postal).toEqual(
        expected,
      );
    });

    it("should set the country", () => {
      const expected = ZCountryCode.Andorra;
      expect(createTestTarget().country(expected).build().country).toEqual(
        expected,
      );
    });
  });

  describe("Copy", () => {
    it("should copy an existing address", () => {
      // Arrange.
      const target = createTestTarget();
      const expected = createTestTarget().holmes().build();

      // Act.
      const actual = target.copy(expected).build();

      // Assert.
      expect(actual).toEqual(expected);
    });
  });
});
