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

test("rejects an invalid due date", () => {
  assert.ok(validateTaskInput({ title: "Valid title", dueDate: "not-a-date" })
    .some((message) => message.includes("Due date")));
});

test("rejects an unsupported priority", () => {
  assert.ok(validateTaskInput({ title: "Valid title", priority: "Urgent" })
    .some((message) => message.includes("Priority")));
});

test("rejects a description longer than 1000 characters", () => {
  assert.ok(validateTaskInput({ title: "Valid title", description: "x".repeat(1001) })
    .some((message) => message.includes("Description")));
});

test("rejects a non-string description", () => {
  assert.ok(validateTaskInput({ title: "Valid title", description: 42 })
    .some((message) => message.includes("Description")));
});
