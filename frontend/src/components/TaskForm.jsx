import { useEffect, useState } from "react";

const empty = { title: "", description: "", priority: "Medium", status: "To Do", dueDate: "" };

export default function TaskForm({ initialTask, onSave, onCancel, saving }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(initialTask ? {
      title: initialTask.title || "",
      description: initialTask.description || "",
      priority: initialTask.priority || "Medium",
      status: initialTask.status || "To Do",
      dueDate: initialTask.dueDate ? new Date(initialTask.dueDate).toISOString().slice(0, 10) : ""
    } : empty);
  }, [initialTask]);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    onSave({ ...form, dueDate: form.dueDate || null });
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <div className="form-heading">
        <div><span className="eyebrow">{initialTask ? "UPDATE ITEM" : "NEW WORK ITEM"}</span><h2>{initialTask ? "Edit task" : "Create a task"}</h2></div>
        <button type="button" className="icon-button" onClick={onCancel} aria-label="Close form">×</button>
      </div>
      <label>Task title<input name="title" value={form.title} onChange={update} minLength="2" maxLength="100" placeholder="e.g. Build REST API" required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={update} maxLength="1000" rows="3" placeholder="Add context or acceptance criteria..." /></label>
      <div className="form-grid">
        <label>Priority<select name="priority" value={form.priority} onChange={update}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label>
        <label>Status<select name="status" value={form.status} onChange={update}><option>To Do</option><option>In Progress</option><option>Completed</option></select></label>
      </div>
      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={update} /></label>
      <div className="form-actions"><button type="button" className="button secondary" onClick={onCancel}>Cancel</button><button className="button primary" disabled={saving}>{saving ? "Saving..." : initialTask ? "Save changes" : "Create task"}</button></div>
    </form>
  );
}
