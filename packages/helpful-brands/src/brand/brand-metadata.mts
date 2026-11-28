import type { IZMetadata } from "@zthun/helpful-query";
import { ZMetadataBuilder } from "@zthun/helpful-query";
import { isTagged, ZTag } from "@zthun/helpful-reflection";

const BrandMetadata = "zthunworks:brand:metadata";

/**
 * Creates field metadata for displaying, sorting, and editing brand records.
 */
export abstract class ZBrandMetadata {
  /**
   * Returns the metadata for all supported brand fields.
   */
  public static all(): IZMetadata[] {
    const properties = Object.getOwnPropertyNames(ZBrandMetadata);

    const metadata = properties
      .filter((p) => isTagged(BrandMetadata, ZBrandMetadata, p))
      .map((p) => ZBrandMetadata[p])
      .map((fn) => fn as () => IZMetadata)
      .map((fn) => fn.call(null));

    return metadata;
  }

  /**
   * Returns metadata for the sortable, read-only brand ID.
   */
  @ZTag(BrandMetadata)
  public static id() {
    return new ZMetadataBuilder()
      .id("id")
      .name("ID")
      .path("id")
      .editable(false)
      .text()
      .sortable()
      .build();
  }

  /**
   * Returns metadata for the editable, sortable active flag.
   */
  @ZTag(BrandMetadata)
  public static active() {
    return new ZMetadataBuilder()
      .id("active")
      .name("Active")
      .path("active")
      .boolean()
      .editable()
      .sortable()
      .build();
  }

  /**
   * Returns metadata for the editable, sortable brand name.
   */
  @ZTag(BrandMetadata)
  public static $name() {
    return new ZMetadataBuilder()
      .id("name")
      .name("Name")
      .path("name")
      .text()
      .editable()
      .sortable()
      .build();
  }

  /**
   * Returns metadata for the founding date, displayed as Launched in yyyy-MM-dd format.
   */
  @ZTag(BrandMetadata)
  public static launched() {
    return new ZMetadataBuilder()
      .id("launched")
      .name("Launched")
      .path("founded")
      .date()
      .format("yyyy-MM-dd")
      .editable()
      .sortable()
      .build();
  }

  /**
   * Returns metadata for the editable, sortable owner name.
   */
  @ZTag(BrandMetadata)
  public static owner() {
    return new ZMetadataBuilder()
      .id("owner")
      .name("Owner")
      .path("owner")
      .text()
      .editable()
      .sortable()
      .build();
  }
}
