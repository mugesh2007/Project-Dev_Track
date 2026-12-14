import { useState, useEffect } from "react";
import { LayoutGrid, List, Plus } from "lucide-react";
import api from "../services/api";
import TaskCard from "../components/TaskCard";

const columns = ["To Do", "In Progress", "Completed"];

export default function Tasks() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("kanban");
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");
  const [priority, setPriority] = useState("Medium");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projRes, taskRes] = await Promise.all([
          api.get("/projects"),
          api.get("/tasks"),
        ]);
        setProjects(projRes.data);
        setTasks(taskRes.data);
        if (projRes.data.length > 0) {
          setProjectId(projRes.data[0]._id);
        }
      } catch (err) {
        console.error("Failed to fetch tasks:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getProjectName = (taskProject) => {
    if (taskProject && typeof taskProject === "object") return taskProject.title;
    return projects.find((p) => p._id === taskProject)?.title || "General";
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || !projectId) return;

    try {
      const res = await api.post("/tasks", {
        title: title.trim(),
        projectId,
        priority,
      });
      setTasks([res.data, ...tasks]);
      setTitle("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add task");
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.patch(`/tasks/${taskId}/status`, { status: newStatus });
      setTasks(tasks.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t)));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter((t) => t._id !== taskId));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete task");
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-500">Loading tasks...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Tasks &amp; Kanban Board</h2>
          <p className="mt-1 text-sm text-slate-600">
            Move tasks across workflow stages or switch to a compact list view.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
          <button
            onClick={() => setView("kanban")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
              view === "kanban" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <LayoutGrid className="h-4 w-4" /> Kanban
          </button>
          <button
            onClick={() => setView("list")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
              view === "list" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <List className="h-4 w-4" /> List
          </button>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Create a project first before adding tasks.
        </div>
      ) : (
        <form onSubmit={handleAddTask} className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
          <input
            type="text"
            placeholder="New task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none sm:col-span-2"
          />

          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          >
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.title}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
        </form>
      )}

      {view === "kanban" ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {columns.map((col) => {
            const columnTasks = tasks.filter((t) => t.status === col);
            return (
              <div key={col} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-100/70 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800">{col}</h3>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                    {columnTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {columnTasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      projectName={getProjectName(task.project)}
                      onStatusChange={handleStatusChange}
                      onDelete={handleDelete}
                    />
                  ))}
                  {columnTasks.length === 0 && (
                    <p className="rounded-lg border border-dashed border-slate-300 py-8 text-center text-xs text-slate-400">
                      No tasks in {col}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              projectName={getProjectName(task.project)}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
