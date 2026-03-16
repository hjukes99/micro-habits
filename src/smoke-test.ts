import test from "node:test";
import assert from "node:assert/strict";
import { pitch } from "./index";

test("pitch returns expected text", () => {
  assert.match(pitch(), /Micro Habits/i);
});
