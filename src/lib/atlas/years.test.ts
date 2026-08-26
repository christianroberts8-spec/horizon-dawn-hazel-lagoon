import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { borderYear, nearestSnapshot } from "./years.ts";

describe("historical snapshot matching", () => {
  it("keeps 2010 borders in 2010, not the present-day frame", () => {
    const snap = nearestSnapshot(2010);
    assert.equal(snap.year, 2010);
    assert.equal(borderYear(snap), 2010);
  });

  it("uses present-day borders from South Sudan (2011) through 2025", () => {
    assert.equal(borderYear(nearestSnapshot(2011)), 2026);
    assert.equal(borderYear(nearestSnapshot(2014)), 2026);
    assert.equal(borderYear(nearestSnapshot(2025)), 2026);
    assert.equal(borderYear(nearestSnapshot(2026)), 2026);
  });

  it("switches to the 1994 frame when the Soviet Union ends, not in 1989", () => {
    assert.equal(borderYear(nearestSnapshot(1989)), 1960);
    assert.equal(borderYear(nearestSnapshot(1991)), 1994);
    assert.equal(borderYear(nearestSnapshot(1993)), 1994);
    assert.equal(borderYear(nearestSnapshot(1994)), 1994);
  });
});
