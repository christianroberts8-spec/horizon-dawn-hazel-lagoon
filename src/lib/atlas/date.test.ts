import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  addDate,
  addDays,
  addMonths,
  addYears,
  clampDate,
  daysInMonth,
  formatPlayhead,
  isAtEnd,
  isAtStart,
} from "./date.ts";

describe("atlas date playhead", () => {
  it("skips year 0 when adding years", () => {
    assert.deepEqual(addYears({ year: -1, month: 6, day: 15 }, 1), { year: 1, month: 6, day: 15 });
    assert.deepEqual(addYears({ year: 1, month: 6, day: 15 }, -1), { year: -1, month: 6, day: 15 });
    assert.equal(addYears({ year: 1, month: 1, day: 1 }, -10).year, -10);
    assert.equal(addYears({ year: -1, month: 1, day: 1 }, 10).year, 10);
  });

  it("steps 1 / 10 / 100 years", () => {
    assert.equal(addDate({ year: 1000, month: 1, day: 1 }, "year", 1).year, 1001);
    assert.equal(addDate({ year: 1000, month: 1, day: 1 }, "year", 10).year, 1010);
    assert.equal(addDate({ year: 1000, month: 1, day: 1 }, "year", 100).year, 1100);
    assert.equal(addDate({ year: 1000, month: 1, day: 1 }, "year", -1).year, 999);
  });

  it("steps months and skips year 0", () => {
    assert.deepEqual(addMonths({ year: 1000, month: 1, day: 31 }, 1), { year: 1000, month: 2, day: 28 });
    assert.deepEqual(addMonths({ year: -1, month: 12, day: 1 }, 1), { year: 1, month: 1, day: 1 });
    assert.deepEqual(addMonths({ year: 1, month: 1, day: 1 }, -1), { year: -1, month: 12, day: 1 });
    assert.deepEqual(addMonths({ year: 1000, month: 1, day: 1 }, 10), { year: 1000, month: 11, day: 1 });
    assert.deepEqual(addMonths({ year: 1000, month: 1, day: 1 }, 100), { year: 1008, month: 5, day: 1 });
  });

  it("steps days including leap years", () => {
    assert.equal(daysInMonth(2024, 2), 29);
    assert.equal(daysInMonth(2025, 2), 28);
    assert.deepEqual(addDays({ year: 1000, month: 1, day: 1 }, 1), { year: 1000, month: 1, day: 2 });
    assert.deepEqual(addDays({ year: 1000, month: 1, day: 1 }, 10), { year: 1000, month: 1, day: 11 });
    assert.deepEqual(addDays({ year: 1000, month: 1, day: 1 }, 100), { year: 1000, month: 4, day: 11 });
    assert.deepEqual(addDays({ year: 2024, month: 2, day: 28 }, 1), { year: 2024, month: 2, day: 29 });
    assert.deepEqual(addDays({ year: -1, month: 12, day: 31 }, 1), { year: 1, month: 1, day: 1 });
  });

  it("clamps the playhead to 4000 BC … 2026", () => {
    assert.deepEqual(clampDate(-5000, 6, 15), { year: -4000, month: 6, day: 15 });
    assert.deepEqual(addYears({ year: 2026, month: 6, day: 1 }, 1), { year: 2026, month: 6, day: 1 });
    assert.deepEqual(addMonths({ year: 2026, month: 12, day: 1 }, 1), { year: 2026, month: 12, day: 31 });
    assert.deepEqual(addDays({ year: 2026, month: 12, day: 31 }, 1), { year: 2026, month: 12, day: 31 });
  });

  it("treats end-of-timeline per unit so year-mode play can stop in 2026", () => {
    const mid2026 = { year: 2026, month: 6, day: 15 };
    assert.equal(isAtEnd(mid2026, "year"), true);
    assert.equal(isAtEnd(mid2026, "month"), false);
    assert.equal(isAtEnd({ year: 2026, month: 12, day: 1 }, "month"), true);
    assert.equal(isAtEnd({ year: 2026, month: 12, day: 1 }, "day"), false);
    assert.equal(isAtEnd({ year: 2026, month: 12, day: 31 }, "day"), true);
    assert.equal(isAtStart({ year: -4000, month: 6, day: 1 }, "year"), true);
    assert.equal(isAtStart({ year: -4000, month: 6, day: 1 }, "month"), false);
  });

  it("formats the playhead for toasts", () => {
    assert.equal(formatPlayhead({ year: 1000, month: 7, day: 4 }, "en", "year"), "AD 1000");
    assert.equal(formatPlayhead({ year: 1000, month: 7, day: 4 }, "en", "month"), "Jul AD 1000");
    assert.equal(formatPlayhead({ year: 1000, month: 7, day: 4 }, "en", "day"), "4 Jul AD 1000");
    assert.equal(formatPlayhead({ year: -1, month: 1, day: 1 }, "en", "year"), "1 BC");
  });
});
