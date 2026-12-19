import test from "node:test";
import assert from "node:assert/strict";

import { greeting } from "../src/main.js";

test("greeting is deterministic", () => {
  assert.equal(greeting("developer"), "Hello, developer!");
});
