const priorityClass = (value) => value.toLowerCase();

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date";
  return (
    <article className="task-card">
      <div className="task-topline"><span className={`priority ${priorityClass(task.priority)}`}>{task.priority}</span><button className="more-button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}>•••</button></div>
      <h3>{task.title}</h3>
      <p className="task-description">{task.description || "No description provided."}</p>
      <div className="task-meta"><span>◷ {due}</span><span className="task-id">#{task._id.slice(-6)}</span></div>
      <div className="task-footer">
        <select aria-label={`Status for ${task.title}`} value={task.status} onChange={(e) => onStatusChange(task, e.target.value)}>
          <option>To Do</option><option>In Progress</option><option>Completed</option>
        </select>
        <button className="text-button danger-text" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </article>
  );
}
