const mongoose = require("mongoose");
const Task = require("../models/Task");
const Project = require("../models/Project");
const User = require("../models/User");

// Helper: Confirm project exists and belongs to the logged-in user
const verifyProjectAccess = async (projectId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    return { error: "Invalid project ID format", status: 400 };
  }

  const project = await Project.findById(projectId);
  if (!project) {
    return { error: "Project not found", status: 404 };
  }

  if (project.owner.toString() !== userId) {
    return { error: "Not authorized to access this project", status: 403 };
  }

  return { project };
};

// @desc    Create a new task
// @route   POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      projectId,
      assignedTo,
      priority,
      status,
      dueDate,
    } = req.body;

    if (!title || !projectId) {
      return res
        .status(400)
        .json({ message: "Task title and projectId are required" });
    }

    // Check parent project ownership
    const access = await verifyProjectAccess(projectId, req.user.id);
    if (access.error) {
      return res.status(access.status).json({ message: access.error });
    }

    // Validate assigned user if provided
    let assigneeId = req.user.id;
    if (assignedTo) {
      if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
        return res.status(400).json({ message: "Invalid assignedTo user ID" });
      }
      const userExists = await User.findById(assignedTo);
      if (!userExists) {
        return res.status(404).json({ message: "Assigned user not found" });
      }
      assigneeId = assignedTo;
    }

    // Validate dueDate if provided
    if (dueDate && isNaN(Date.parse(dueDate))) {
      return res.status(400).json({ message: "Invalid dueDate format" });
    }

    const task = await Task.create({
      title,
      description,
      project: projectId,
      assignedTo: assigneeId,
      priority,
      status,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    });

    const populatedTask = await Task.findById(task._id)
      .populate("project", "title")
      .populate("assignedTo", "name email");

    res.status(201).json(populatedTask);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res
      .status(500)
      .json({ message: "Server error creating task", error: error.message });
  }
};

// @desc    Get all tasks for user's projects (supports ?projectId=...)
// @route   GET /api/tasks
exports.getTasks = async (req, res) => {
  try {
    const { projectId } = req.query;

    if (projectId) {
      const access = await verifyProjectAccess(projectId, req.user.id);
      if (access.error) {
        return res.status(access.status).json({ message: access.error });
      }

      const tasks = await Task.find({ project: projectId })
        .populate("project", "title")
        .populate("assignedTo", "name email")
        .sort({ createdAt: -1 });

      return res.status(200).json(tasks);
    }

    // Fetch all tasks across all projects owned by this user
    const userProjects = await Project.find({ owner: req.user.id }).select("_id");
    const projectIds = userProjects.map((p) => p._id);

    const tasks = await Task.find({ project: { $in: projectIds } })
      .populate("project", "title")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error fetching tasks", error: error.message });
  }
};

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
exports.getTaskById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID format" });
    }

    const task = await Task.findById(req.params.id)
      .populate("project", "title owner")
      .populate("assignedTo", "name email");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.project.owner.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to view this task" });
    }

    res.status(200).json(task);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error fetching task", error: error.message });
  }
};

// @desc    Update task details (title, description, priority, status, dueDate, assignedTo)
// @route   PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID format" });
    }

    const task = await Task.findById(req.params.id).populate("project", "owner");
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.project.owner.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this task" });
    }

    const { title, description, priority, status, dueDate, assignedTo } =
      req.body;

    if (dueDate !== undefined && dueDate !== null && isNaN(Date.parse(dueDate))) {
      return res.status(400).json({ message: "Invalid dueDate format" });
    }

    if (assignedTo !== undefined) {
      if (assignedTo === null || assignedTo === "") {
        task.assignedTo = null;
      } else {
        if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
          return res.status(400).json({ message: "Invalid assignedTo user ID" });
        }
        const userExists = await User.findById(assignedTo);
        if (!userExists) {
          return res.status(404).json({ message: "Assigned user not found" });
        }
        task.assignedTo = assignedTo;
      }
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ message: "Task title cannot be empty" });
      }
      task.title = title.trim();
    }
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) {
      task.dueDate = dueDate ? new Date(dueDate) : null;
    }

    const updatedTask = await task.save();
    await updatedTask.populate("assignedTo", "name email");

    res.status(200).json(updatedTask);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res
      .status(500)
      .json({ message: "Server error updating task", error: error.message });
  }
};

// @desc    Update task status only (used by Kanban board)
// @route   PATCH /api/tasks/:id/status
exports.updateTaskStatus = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID format" });
    }

    const { status } = req.body;
    const allowedStatuses = ["To Do", "In Progress", "Completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Status must be 'To Do', 'In Progress', or 'Completed'",
      });
    }

    const task = await Task.findById(req.params.id).populate("project", "owner");
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.project.owner.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this task" });
    }

    task.status = status;
    await task.save();

    res.status(200).json(task);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error updating status", error: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID format" });
    }

    const task = await Task.findById(req.params.id).populate("project", "owner");
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.project.owner.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this task" });
    }

    await task.deleteOne();

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error deleting task", error: error.message });
  }
};