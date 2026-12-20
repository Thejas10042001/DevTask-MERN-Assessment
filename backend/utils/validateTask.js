const allowedStatuses = ["To Do", "In Progress", "Completed"];
const allowedPriorities = ["Low", "Medium", "High", "Critical"];
const allowedFields = ["title", "description", "status", "priority", "dueDate"];

function validateTaskInput(input, { partial = false } = {}) {
  const errors = [];
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return ["Request body must be a JSON object."];
  }

  const unknown = Object.keys(input).filter((key) => !allowedFields.includes(key));
  if (unknown.length) errors.push(`Unsupported field(s): ${unknown.join(", ")}.`);

  if (!partial || Object.hasOwn(input, "title")) {
    if (typeof input.title !== "string" || input.title.trim().length < 2) {
      errors.push("Title must contain at least 2 characters.");
    } else if (input.title.trim().length > 100) {
      errors.push("Title cannot exceed 100 characters.");
    }
  }

  if (Object.hasOwn(input, "description")) {
    if (typeof input.description !== "string" || input.description.length > 1000) {
      errors.push("Description must be text and cannot exceed 1000 characters.");
    }
  }
  if (Object.hasOwn(input, "status") && !allowedStatuses.includes(input.status)) {
    errors.push(`Status must be one of: ${allowedStatuses.join(", ")}.`);
  }
  if (Object.hasOwn(input, "priority") && !allowedPriorities.includes(input.priority)) {
    errors.push(`Priority must be one of: ${allowedPriorities.join(", ")}.`);
  }
  if (Object.hasOwn(input, "dueDate") && input.dueDate !== null &&
      (typeof input.dueDate !== "string" || Number.isNaN(Date.parse(input.dueDate)))) {
    errors.push("Due date must be a valid date string or null.");
  }
  return errors;
}

module.exports = { validateTaskInput };
