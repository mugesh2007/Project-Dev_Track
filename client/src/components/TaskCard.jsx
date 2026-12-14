import { Calendar, Trash2 } from "lucide-react";

const priorityColors = {
  High: "bg-rose-100 text-rose-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-emerald-100 text-emerald-700",
};

export default function TaskCard({
  task,
  projectName,
  onStatusChange,
  onDelete,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <span
          className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
            priorityColors[task.priority] || "bg-slate-100 text-slate-700"
          }`}
        >
          {task.priority}
        </span>

        {onDelete && (
          <button
            onClick={() => onDelete(task._id)}
            className="text-slate-400 hover:text-rose-600"
            title="Delete Task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <h4 className="mt-2 font-semibold text-slate-900">{task.title}</h4>
      {projectName && (
        <p className="mt-0.5 text-xs font-medium text-indigo-600">{projectName}</p>
      )}
      {task.description && (
        <p className="mt-1.5 text-xs text-slate-600">{task.description}</p>
      )}

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <span className="flex items-center gap-1 text-xs text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          {task.dueDate || "No due date"}
        </span>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
}