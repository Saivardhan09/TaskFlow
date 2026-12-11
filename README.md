# TaskFlow – MERN Stack Task Management System

## Project Overview

TaskFlow is a full-stack Task Management System developed using the MERN stack. It allows users to create, view, update, delete, search, filter, and sort tasks through a responsive web interface.

The application provides a dashboard displaying task statistics and a dedicated task management page for organizing daily activities.

## Features

- Create new tasks.
- View all available tasks.
- Update existing tasks.
- Delete tasks.
- Search tasks by title.
- Filter tasks by status and priority.
- Sort tasks by creation date and due date.
- Dashboard with task statistics.
- Form validation.
- Backend API error handling.
- MongoDB database integration.

## Technology Stack

### Frontend
- React.js
- Vite
- Axios
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- Mongoose
- REST API

### Database
- MongoDB Atlas

## Project Structure

```text
TaskFlow/
├── client/
│   └── src/
│       ├── components/
│       │   ├── Sidebar.jsx
│       │   ├── Navbar.jsx
│       │   ├── TaskCard.jsx
│       │   └── StatCard.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   └── Tasks.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── .env.example
├── postman/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Never commit your actual `.env` file or database credentials.

### 4. Start the backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get task by ID |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/tasks/dashboard/stats` | Get dashboard statistics |

## Task Fields

| Field | Description |
|---|---|
| title | Task title |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task due date |
| createdAt | Task creation timestamp |
| updatedAt | Last update timestamp |

## Screenshots

### 1. Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png.png)

### 2. Task Management
![Task Management](screenshots/task-management.png.png)

### 3. Create Task
![Create Task](screenshots/create-task.png.png)

### 4. Edit Task
![Edit Task](screenshots/edit-task.png.png)

### 5. Search and Filters
![Search and Filters](screenshots/search-filters.png.png)

### 6. Postman API Testing
![Postman API Testing](screenshots/postman-api.png.png)
## Code0 Usage

Code0 was used for three development activities:

1. Backend code review.
2. React frontend code review.
3. Backend API testing analysis.

A separate Code0 Usage Report documents the prompts, findings, independent verification, and outcomes.

## Author

Developed as part of a MERN Stack Software Developer Intern practical assessment.