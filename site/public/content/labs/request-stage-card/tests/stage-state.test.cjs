const assert = require("node:assert/strict");
const { test } = require("node:test");
const { classifyStage } = require("../.local-tests/StageState.js");

test("configured stage classification", () => {
  const mapping = { open: 0, inProgress: 1, resolved: 2 };
  assert.equal(classifyStage(0, mapping), "open");
  assert.equal(classifyStage(1, mapping), "inProgress");
  assert.equal(classifyStage(2, mapping), "resolved");
  assert.equal(classifyStage(null, mapping), "missing");
  assert.equal(classifyStage(99, mapping), "unsupported");
  assert.equal(classifyStage(1, { ...mapping, resolved: 1 }), "setup");
});
