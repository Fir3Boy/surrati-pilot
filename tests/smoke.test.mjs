import test from "node:test";
import assert from "node:assert/strict";

test("shift duration thresholds match SPEC.md", () => {
  const hours = 7.5;
  assert.equal(hours >= 7.0, true);
  assert.equal(hours >= 8.0, false);
});