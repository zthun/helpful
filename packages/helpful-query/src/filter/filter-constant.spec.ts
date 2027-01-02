import { describe, expect, it } from "vitest";

import {
  ZFilterConstantBuilder,
  ZOperatorConstant,
} from "./filter-constant.mjs";

describe("Constant Filter", () => {
  it("defaults to a true constant.", () => {
    expect(new ZFilterConstantBuilder().build()).toEqual({
      __type__: "constant",
      operator: ZOperatorConstant.True,
    });
  });

  it("accepts false as the initial value.", () => {
    expect(new ZFilterConstantBuilder(false).build().operator).toBe(
      ZOperatorConstant.False,
    );
  });

  it("switches values without changing previously built filters.", () => {
    const builder = new ZFilterConstantBuilder();
    const first = builder.false().build();
    const second = builder.true().build();

    expect(first.operator).toBe(ZOperatorConstant.False);
    expect(second.operator).toBe(ZOperatorConstant.True);
  });
});
