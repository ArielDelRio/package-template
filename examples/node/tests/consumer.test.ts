import { slugify } from "@arieldrio/example";
import { describe, expect, expectTypeOf, it } from "vitest";

describe("the packed package", () => {
  it("runs", () => {
    expect(slugify("Packed Tarball")).toBe("packed-tarball");
  });

  it("ships its types", () => {
    expectTypeOf(slugify).parameters.toEqualTypeOf<[string]>();
    expectTypeOf(slugify).returns.toEqualTypeOf<string>();
  });
});
