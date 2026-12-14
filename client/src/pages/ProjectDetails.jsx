import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, Plus, Trash2 } from "lucide-react";
import api from "../services/api";
import TaskCard from "../components/TaskCard";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const [projRes, taskRes] = await Promise.all([
          api.get(`/projects/${id}`),
          api.get(`/tasks?projectId=${id}`),
        ]);
        setProject(projRes.data);
        setTasks(taskRes.data);
      } catch (err) {
        console.error("Failed to load project details:", err);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [id]);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading project details...</p>;
  }

  if (!project) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow-sm">
        <p className="text-slate-600">Project not found.</p>
        <Link to="/projects" className="mt-3 inline-block font-semibold text-indigo-600 hover:underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  const completed = tasks.filter((t) => t.status === "Completed").length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const res = await api.post("/tasks", {
        title: newTitle.trim(),
        projectId: project._id,
        priority: newPriority,
      });
      setTasks([res.data, ...tasks]);
      setNewTitle("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create task");
    }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      await api.patch(`/tasks/${taskId}/status`, { status });
      setTasks(tasks.map((t) => (t._id === taskId ? { ...t, status } : t)));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update task status");
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter((t) => t._id !== taskId));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleDeleteProject = async () => {
    if (!window.confirm("Delete this project and all its tasks?")) return;
    try {
      await api.delete(`/projects/${project._id}`);
      navigate("/projects");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete project");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600">
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>

        <button
          onClick={handleDeleteProject}
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100"
        >
          <Trash2 className="h-3.5 w-3.5" /> Delete Project
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
              {project.status}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">{project.title}</h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">{project.description}</p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3.5 py-2 text-sm text-slate-600">
            <Calendar className="h-4 w-4 text-indigo-600" />
            <span>
              Deadline:{" "}
              {project.deadline ? new Date(project.deadline).toLocaleDateString() : "Not set"}
            </span>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-700">
            <span>Overall Completion</span>
            <span>
              {completed} of {tasks.length} tasks ({progress}%)
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <form onSubmit={handleAddTask} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
        <input
          type="text"
          placeholder="Add a task to this project..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
        <select
          value={newPriority}
          onChange={(e) => setNewPriority(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add Task
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}
