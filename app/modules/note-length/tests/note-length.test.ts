import { describe, it, expect } from "vitest";
import { MAX_NOTE_LENGTH } from "~/lib/notes";
import { noteLength } from "../index";

describe("noteLength", () => {
  it("has the whole limit left for an empty note", () => {
    expect(noteLength("")).toEqual({
      used: 0,
      remaining: MAX_NOTE_LENGTH,
      limit: MAX_NOTE_LENGTH,
      overLimit: false,
      message: "2,000 of 2,000 characters left",
    });
  });

  it("counts each character the Student typed", () => {
    const result = noteLength("hello");
    expect(result.used).toBe(5);
    expect(result.remaining).toBe(MAX_NOTE_LENGTH - 5);
  });

  it("ignores leading and trailing whitespace, as saving does", () => {
    expect(noteLength("  hi there \n\n").used).toBe(8);
  });

  it("says how many characters over the limit a long note is", () => {
    expect(noteLength("a".repeat(MAX_NOTE_LENGTH + 1234)).message).toBe(
      "1,234 characters over the 2,000 limit"
    );
  });

  it("is not over the limit at exactly the limit", () => {
    const result = noteLength("a".repeat(MAX_NOTE_LENGTH));
    expect(result.remaining).toBe(0);
    expect(result.overLimit).toBe(false);
    expect(result.message).toBe("0 of 2,000 characters left");
  });

  it("is over the limit one character past it, with a negative remainder", () => {
    const result = noteLength("a".repeat(MAX_NOTE_LENGTH + 1));
    expect(result.remaining).toBe(-1);
    expect(result.overLimit).toBe(true);
    expect(result.message).toBe("1 character over the 2,000 limit");
  });

  it("does not count padding around a note at the limit", () => {
    expect(noteLength(`  ${"a".repeat(MAX_NOTE_LENGTH)}  `).overLimit).toBe(
      false
    );
  });
});
