import { useCallback, useEffect, useMemo, useState } from "react";
import { taskApi } from "./services/taskApi";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [priority, setPriority] = useState("All priorities");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (status !== "All statuses") params.status = status;
      if (priority !== "All priorities") params.priority = priority;
      const result = await taskApi.list(params);
      setTasks(result.data || []);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [search, status, priority]);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter((task) => task.status === "To Do").length,
    progress: tasks.filter((task) => task.status === "In Progress").length,
    completed: tasks.filter((task) => task.status === "Completed").length
  }), [tasks]);

  async function saveTask(data) {
    setSaving(true); setError(""); setNotice("");
    try {
      if (editing) await taskApi.update(editing._id, data);
      else await taskApi.create(data);
      setShowForm(false); setEditing(null);
      setNotice(editing ? "Task updated successfully." : "Task created successfully.");
      await loadTasks();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;
    try {
      await taskApi.remove(task._id);
      setNotice("Task deleted.");
      await loadTasks();
    } catch (err) { setError(err.message); }
  }

  async function changeStatus(task, nextStatus) {
    try {
      await taskApi.update(task._id, { status: nextStatus });
      setNotice("Task status updated.");
      await loadTasks();
    } catch (err) { setError(err.message); }
  }

  function openEdit(task) { setEditing(task); setShowForm(true); setError(""); }
  function openCreate() { setEditing(null); setShowForm(true); setError(""); }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">D</span><span>devtask<span className="brand-dot">.</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace"><span className="workspace-avatar">T</span><span><b>Developer space</b><small>Personal workspace</small></span><span className="chevron">⌄</span></div>
        <div className="nav-label">MENU</div>
        <div className="nav-item active"><span>▦</span> Overview</div>
        <div className="sidebar-bottom"><div className="profile-avatar">TS</div><div><b>Thejas's workspace</b><small>MERN assessment</small></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Overview</div><div className="topbar-right"><span className="live-dot"></span> API workspace</div></header>
        <section className="page-content">
          <div className="page-heading"><div><span className="eyebrow">YOUR DEVELOPMENT WORKSPACE</span><h1>Good work starts<br className="mobile-break" /> with a clear plan.</h1><p>Organise your tasks, focus on priorities, and keep shipping.</p></div><button className="button primary create-button" onClick={openCreate}>＋ New task</button></div>

          {error && <div className="alert error-alert" role="alert">{error}<button onClick={() => setError("")}>×</button></div>}
          {notice && <div className="alert success-alert" role="status">{notice}<button onClick={() => setNotice("")}>×</button></div>}

          <section className="stats-grid" aria-label="Task summary">
            <div className="stat-card"><div className="stat-label">Total tasks <span>↗</span></div><strong>{stats.total}</strong><small>In current view</small></div>
            <div className="stat-card"><div className="stat-label">To do <span className="stat-icon muted">○</span></div><strong>{stats.todo}</strong><small>Waiting to start</small></div>
            <div className="stat-card"><div className="stat-label">In progress <span className="stat-icon blue">◷</span></div><strong>{stats.progress}</strong><small>Currently active</small></div>
            <div className="stat-card"><div className="stat-label">Completed <span className="stat-icon green">✓</span></div><strong>{stats.completed}</strong><small>Successfully finished</small></div>
          </section>

          <section className="tasks-section">
            <div className="section-heading"><div><span className="eyebrow">TASK MANAGEMENT</span><h2>Your tasks</h2></div><span className="task-count">{tasks.length} {tasks.length === 1 ? "item" : "items"}</span></div>
            <div className="toolbar">
              <div className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." aria-label="Search tasks" /></div>
              <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status"><option>All statuses</option><option>To Do</option><option>In Progress</option><option>Completed</option></select>
              <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Filter by priority"><option>All priorities</option><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select>
            </div>
            {loading ? <div className="empty-state"><div className="loader"></div><p>Loading your workspace...</p></div> :
              tasks.length ? <div className="task-grid">{tasks.map((task) => <TaskCard key={task._id} task={task} onEdit={openEdit} onDelete={deleteTask} onStatusChange={changeStatus} />)}</div> :
              <div className="empty-state"><div className="empty-icon">✳</div><h3>{search || status !== "All statuses" || priority !== "All priorities" ? "No matching tasks" : "Your task list is clear"}</h3><p>{search || status !== "All statuses" || priority !== "All priorities" ? "Try changing your search or filters." : "Create your first task and turn your next idea into progress."}</p><button className="button secondary" onClick={openCreate}>Create your first task</button></div>}
          </section>
          <footer className="footer">DevTask <span>·</span> Built with the MERN stack</footer>
        </section>
      </main>

      {showForm && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) { setShowForm(false); setEditing(null); } }}><div className="modal"><TaskForm initialTask={editing} onSave={saveTask} onCancel={() => { setShowForm(false); setEditing(null); }} saving={saving} /></div></div>}
    </div>
  );
}
