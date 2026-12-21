import { describe, expect, it } from "vitest";
import { pageCount } from "./pagination";

describe("pageCount", () => {
  it("has one page for an empty list", () => {
    expect(pageCount(0, 10)).toBe(1);
  });

  it("fills whole pages exactly", () => {
    expect(pageCount(20, 10)).toBe(2);
  });
});
