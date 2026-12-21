import { describe, expect, it } from "vitest";
import { pageCount } from "./pagination";

describe("pageCount", () => {
  it("has one page for an empty list", () => {
    expect(pageCount(0, 10)).toBe(1);
  });

  it("fills whole pages exactly", () => {
    expect(pageCount(20, 10)).toBe(2);
  });

  it("counts a partly filled last page", () => {
    expect(pageCount(21, 10)).toBe(3);
  });

  it("gives a list shorter than one page a single page", () => {
    expect(pageCount(3, 10)).toBe(1);
  });
});
