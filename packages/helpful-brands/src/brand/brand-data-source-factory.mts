import type { IZDataSource } from "@zthun/helpful-query";
import {
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
} from "@zthun/helpful-query";

import type { IZBrand } from "./brand.mjs";
import { ZBrandKnown } from "./brand-known.mjs";

/**
 * Creates an in-memory data source of known brands for demos and tests.
 */
export abstract class ZBrandDataSourceFactory {
  /**
   * Creates a source that searches brand names and owners.
   *
   * Count and retrieval responses use a 250 ms delay.
   *
   * @returns
   *        A data source populated with the known brand fixtures.
   */
  public static create(): IZDataSource<IZBrand> {
    const search = new ZDataSearchFields(["name", "owner"]);

    const options = new ZDataSourceStaticOptionsBuilder()
      .delay(250)
      .search(search)
      .build();

    return new ZDataSourceStatic<IZBrand>(ZBrandKnown.all(), options);
  }
}
