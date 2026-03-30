import assert from "node:assert/strict";
import { isWithinWindow } from "../src/dateWindow.js";

assert.equal(isWithinWindow("2026-03-30", "2026-03-01", "2026-03-31"), true);
assert.equal(isWithinWindow("2026-04-01", "2026-03-01", "2026-03-31"), false);
console.log("OK");
