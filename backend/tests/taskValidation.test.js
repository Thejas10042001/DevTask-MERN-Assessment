const test = require("node:test");
const assert = require("node:assert/strict");
const { validateTaskInput } = require("../utils/validateTask");

test("accepts a valid task", () => {
  assert.deepEqual(validateTaskInput({
    title: "Prepare assessment", description: "Build MERN app",
    status: "To Do", priority: "High", dueDate: "2026-12-25"
  }), []);
});

test("rejects a short title", () => {
  assert.ok(validateTaskInput({ title: "x" }).some((message) => message.includes("Title")));
});

test("rejects unsupported status", () => {
  assert.ok(validateTaskInput({ title: "Valid title", status: "Blocked" }).some((message) => message.includes("Status")));
});

test("rejects unknown fields", () => {
  assert.ok(validateTaskInput({ title: "Valid title", owner: "someone" }).some((message) => message.includes("Unsupported")));
});

test("allows partial updates without title", () => {
  assert.deepEqual(validateTaskInput({ status: "Completed" }, { partial: true }), []);
});
