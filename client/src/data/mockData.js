export const mockUser = {
  _id: "user_01",
  name: "Mugesh",
  email: "mugesh@gmail.com",
  role: "Full-Stack MERN Developer",
  joinedDate: "2026-10-15",
};

export const initialProjects = [
  {
    _id: "proj_01",
    title: "Voice RAG Assistant",
    description:
      "Real-time voice-enabled Retrieval-Augmented Generation system for querying technical documentation.",
    status: "In Progress",
    deadline: "2026-12-28",
  },
  {
    _id: "proj_02",
    title: "DevTrack MERN",
    description:
      "Centralized project and Kanban task tracking platform for software developers and small engineering teams.",
    status: "In Progress",
    deadline: "2026-12-22",
  },
  {
    _id: "proj_03",
    title: "E-Commerce Microservices",
    description:
      "Scalable storefront with cart state, Stripe checkout integration, and inventory dashboard.",
    status: "Planning",
    deadline: "2027-01-15",
  },
  {
    _id: "proj_04",
    title: "Smart Plant Disease Detector",
    description:
      "DenseNet-121 leaf disease classifier paired with organic and chemical treatment recommendations.",
    status: "Completed",
    deadline: "2026-11-30",
  },
];

export const initialTasks = [
  {
    _id: "task_01",
    title: "Develop React Login & Register UI",
    description: "Build responsive auth forms with client-side validation states.",
    project: "proj_02",
    assignedTo: "Mugesh",
    priority: "High",
    status: "Completed",
    dueDate: "2026-12-16",
  },
  {
    _id: "task_02",
    title: "Implement Kanban Drag/Status Controls",
    description: "Allow moving tasks across To Do, In Progress, and Completed columns.",
    project: "proj_02",
    assignedTo: "Mugesh",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-12-19",
  },
  {
    _id: "task_03",
    title: "Connect Axios Interceptors",
    description: "Configure withCredentials for HTTP-only JWT cookie requests.",
    project: "proj_02",
    assignedTo: "Mugesh",
    priority: "Medium",
    status: "To Do",
    dueDate: "2026-12-21",
  },
  {
    _id: "task_04",
    title: "Integrate Whisper Speech-to-Text",
    description: "Stream microphone audio chunks to the transcription endpoint.",
    project: "proj_01",
    assignedTo: "Mugesh",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-12-24",
  },
  {
    _id: "task_05",
    title: "Build Vector Embeddings Pipeline",
    description: "Chunk markdown docs and index embeddings for similarity search.",
    project: "proj_01",
    assignedTo: "Mugesh",
    priority: "Medium",
    status: "To Do",
    dueDate: "2026-12-27",
  },
  {
    _id: "task_06",
    title: "Design Product Catalog Schema",
    description: "Define MongoDB schemas for SKUs, categories, and stock counts.",
    project: "proj_03",
    assignedTo: "Mugesh",
    priority: "Low",
    status: "To Do",
    dueDate: "2027-01-05",
  },
  {
    _id: "task_07",
    title: "Deploy Streamlit Inference App",
    description: "Package model weights and verify leaf image upload latency.",
    project: "proj_04",
    assignedTo: "Mugesh",
    priority: "Medium",
    status: "Completed",
    dueDate: "2026-11-28",
  },
];