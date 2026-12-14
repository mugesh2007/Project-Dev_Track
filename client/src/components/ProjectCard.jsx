import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";

const statusStyles = {
  Planning: "bg-amber-100 text-amber-800",
  "In Progress": "bg-indigo-100 text-indigo-800",
  Completed: "bg-emerald-100 text-emerald-800",
  "On Hold": "bg-slate-200 text-slate-700",
};

export default function ProjectCard({ project, tasks = [] }) {
  const projectTasks = tasks.filter(
    (t) => (t.project?._id || t.project) === project._id
  );
  const completedCount = projectTasks.filter((t) => t.status === "Completed").length;
  const progress =
    projectTasks.length > 0
      ? Math.round((completedCount / projectTasks.length) * 100)
      : project.status === "Completed"
      ? 100
      : 0;
  const formattedDeadline = project.deadline
    ? new Date(project.deadline).toLocaleDateString()
    : "No deadline";

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              statusStyles[project.status] || "bg-slate-100 text-slate-700"
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm text-slate-600">
          {project.description || "No description provided."}
        </p>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs font-medium text-slate-600">
            <span>Progress</span>
            <span>
              {completedCount}/{projectTasks.length} tasks ({progress}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {formattedDeadline}
        </span>
        <Link
          to={`/projects/${project._id}`}
          className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-700"
        >
          Details <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}