import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FolderKanban, Clock, CheckCircle2, AlertTriangle } from "lucide-react";
import api from "../services/api";
import ProjectCard from "../components/ProjectCard";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projRes, taskRes] = await Promise.all([
          api.get("/projects"),
          api.get("/tasks"),
        ]);
        setProjects(projRes.data);
        setTasks(taskRes.data);
      } catch (err) {
        console.error("Dashboard load error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading workspace overview...</p>;
  }

  const activeTasks = tasks.filter((t) => t.status !== "Completed").length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const highPriorityTasks = tasks.filter(
    (t) => t.priority === "High" && t.status !== "Completed"
  ).length;

  const stats = [
    { label: "Total Projects", value: projects.length, icon: FolderKanban, color: "bg-indigo-50 text-indigo-600" },
    { label: "Active Tasks", value: activeTasks, icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Completed Tasks", value: completedTasks, icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
    { label: "High Priority Open", value: highPriorityTasks, icon: AlertTriangle, color: "bg-rose-50 text-rose-600" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="mt-1 text-sm text-slate-600">
          Track your active development projects and sprint task completion.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
            </div>
            <div className={`rounded-xl p-3 ${color}`}>
              <Icon className="h-6 w-6" />
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Recent Projects</h3>
          <Link to="/projects" className="text-sm font-semibold text-indigo-600 hover:underline">
            View all projects
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No projects yet. Create your first project from the Projects tab!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project._id} project={project} tasks={tasks} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
