const { greet } = require("../public/script.js");

const test = require("node:test");

const assert = require("node:assert/strict");

test("greet function returns Welcome, Naine!", () => {
  assert.strictEqual(greet("Naine"), "Welcome, Naine!");
});
