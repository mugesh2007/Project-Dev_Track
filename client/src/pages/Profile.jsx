import { useState, useEffect } from "react";
import { Mail, Briefcase, FolderKanban, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Profile() {
  const { user } = useAuth();
  const [counts, setCounts] = useState({ projects: 0, completedTasks: 0 });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [projRes, taskRes] = await Promise.all([
          api.get("/projects"),
          api.get("/tasks"),
        ]);
        setCounts({
          projects: projRes.data.length,
          completedTasks: taskRes.data.filter((t) => t.status === "Completed").length,
        });
      } catch (err) {
        console.error("Profile stats error:", err);
      }
    };
    loadStats();
  }, []);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Developer Profile</h2>
        <p className="mt-1 text-sm text-slate-600">
          Your account details and workspace contribution summary.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-600 text-3xl font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || "D"}
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold text-slate-900">{user?.name}</h3>
            <p className="text-sm font-medium text-indigo-600">Full-Stack MERN Developer</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500">Email</p>
              <p className="text-sm font-medium text-slate-800">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Briefcase className="h-5 w-5 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500">Stack</p>
              <p className="text-sm font-medium text-slate-800">MongoDB, Express, React, Node</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <FolderKanban className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Managed Projects</p>
            <p className="text-2xl font-bold text-slate-900">{counts.projects}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Tasks Completed</p>
            <p className="text-2xl font-bold text-slate-900">{counts.completedTasks}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
