const mongoose = require("mongoose");
const Task = require("../models/Task");
const { validateTaskInput } = require("../utils/validateTask");

function validateId(id, res) {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ success: false, message: "Invalid task ID." });
    return false;
  }
  return true;
}

async function getTasks(req, res, next) {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.search) {
      const term = req.query.search.trim().slice(0, 100);
      filter.$or = [
        { title: { $regex: term, $options: "i" } },
        { description: { $regex: term, $options: "i" } }
      ];
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) { next(error); }
}

async function getTask(req, res, next) {
  try {
    if (!validateId(req.params.id, res)) return;
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, data: task });
  } catch (error) { next(error); }
}

async function createTask(req, res, next) {
  try {
    const errors = validateTaskInput(req.body);
    if (errors.length) return res.status(400).json({ success: false, message: "Validation failed.", errors });
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, message: "Task created.", data: task });
  } catch (error) { next(error); }
}

async function updateTask(req, res, next) {
  try {
    if (!validateId(req.params.id, res)) return;
    const errors = validateTaskInput(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ success: false, message: "Validation failed.", errors });
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, message: "Task updated.", data: task });
  } catch (error) { next(error); }
}

async function deleteTask(req, res, next) {
  try {
    if (!validateId(req.params.id, res)) return;
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, message: "Task deleted." });
  } catch (error) { next(error); }
}

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
