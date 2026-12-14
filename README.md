Here is a clean, straightforward `README.md` tailored to your exact **DevTrack** MERN stack structure, environment variables, and API endpoints. Copy and paste this directly into `~/Desktop/DevTrack/README.md`:

```markdown
# DevTrack — Developer Project & Task Management System

DevTrack is a full-stack MERN (MongoDB, Express.js, React, Node.js) web application built to help developers organize repositories, track project deadlines, and manage tasks across a Kanban board.

## Features

- **JWT Authentication:** Secure user registration, login, and session persistence using HTTP-only cookies and `bcryptjs` password hashing.
- **Dashboard Analytics:** Live overview of total projects, active tasks, completed tasks, and high-priority open items.
- **Project Management:** Create, search, filter, update, and delete projects with automatic progress calculation (`completedTasks / totalTasks`).
- **Kanban & List Task Board:** Create tasks linked to specific projects, assign priorities (`Low`, `Medium`, `High`), and move tasks across `To Do`, `In Progress`, and `Completed` stages.
- **Owner-Restricted Access:** Backend middleware and ownership checks ensure users can only view and modify their own projects and tasks.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS v4, React Router, Axios, Lucide React
- **Backend:** Node.js, Express.js, Mongoose, JSON Web Tokens (`jsonwebtoken`), `cookie-parser`, `bcryptjs`
- **Database:** MongoDB

## Project Structure

```text
DevTrack/
├── client/                 # React + Tailwind frontend (Vite)
│   └── src/
│       ├── components/     # Layout, Sidebar, Navbar, ProjectCard, TaskCard, ProtectedRoute
│       ├── context/        # AuthContext for global user session state
│       ├── pages/          # Login, Register, Dashboard, Projects, ProjectDetails, Tasks, Profile
│       └── services/       # Centralized Axios client (withCredentials: true)
├── server/                 # Express + MongoDB REST API
│   ├── config/             # MongoDB connection setup
│   ├── controllers/        # Auth, Project, and Task route handlers
│   ├── middleware/         # JWT verification and request logger
│   ├── models/             # User, Project, and Task Mongoose schemas
│   └── routes/             # API route definitions
└── README.md

```

## Getting Started

### Prerequisites

* Node.js (v20.19+ or v22+ recommended)
* MongoDB running locally on `127.0.0.1:27017` (or a MongoDB Atlas URI)

### 1. Backend Setup

```bash
cd server
npm install

```

Create a `.env` file inside `server/` with the following variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/devtrack
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173

```

Start the Express server:

```bash
npm run dev

```

The API will run on `http://localhost:5000`.

### 2. Frontend Setup

Open a new terminal tab:

```bash
cd client
npm install
npm run dev

```

The React app will run on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server health check |
| `POST` | `/api/auth/register` | Public | Register a new developer account |
| `POST` | `/api/auth/login` | Public | Log in and set HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | Private | Get currently authenticated user |
| `GET` | `/api/projects` | Private | List all projects owned by logged-in user |
| `POST` | `/api/projects` | Private | Create a new project |
| `GET` | `/api/projects/:id` | Private | Get single project details |
| `PUT` | `/api/projects/:id` | Private | Update a project |
| `DELETE` | `/api/projects/:id` | Private | Delete a project and its tasks |
| `GET` | `/api/tasks` | Private | List tasks (supports `?projectId=`) |
| `POST` | `/api/tasks` | Private | Create a new task |
| `PUT` | `/api/tasks/:id` | Private | Update task details |
| `PATCH` | `/api/tasks/:id/status` | Private | Update task workflow status |
| `DELETE` | `/api/tasks/:id` | Private | Delete a task |

```