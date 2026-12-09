const assert = require("node:assert");
const { greet, add } = require("./index");

assert.strictEqual(greet("Sam"), "Hello, Sam!");
assert.strictEqual(add(2, 3), 5);
assert.strictEqual(add(-1, 1), 0);

console.log("All tests passed");
