import { describe, expect, it } from "vitest";
import { slugify } from "../src/index.ts";

describe("slugify", () => {
  it("lowercases and joins words with hyphens", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("drops accents and symbols", () => {
    expect(slugify("  Árbol & Niño!  ")).toBe("arbol-nino");
  });
});
