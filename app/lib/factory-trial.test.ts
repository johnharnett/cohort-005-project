import { describe, expect, it } from "vitest";
import { trialHasEnded } from "./factory-trial";

const startedAt = new Date("2026-01-01T12:00:00Z");

describe("trialHasEnded", () => {
  it("is false before the last whole day has passed", () => {
    expect(
      trialHasEnded(startedAt, 7, new Date("2026-01-08T11:59:59.999Z"))
    ).toBe(false);
  });

  it("is true at the moment the trial's days have passed", () => {
    expect(trialHasEnded(startedAt, 7, new Date("2026-01-08T12:00:00Z"))).toBe(
      true
    );
  });

  it("is true after the trial has ended", () => {
    expect(trialHasEnded(startedAt, 7, new Date("2026-02-01T00:00:00Z"))).toBe(
      true
    );
  });
});
