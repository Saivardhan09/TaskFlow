# TaskFlow – MERN Stack Task Management System

## 1. Project Overview

TaskFlow is a full-stack Task Management System developed using the MERN stack. It allows users to create, view, update, delete, search, filter, and sort tasks through a responsive web interface.

The application provides a dashboard displaying task statistics and a dedicated task management page for organizing daily activities.

## 2. Features and Functionality

- Create new tasks.
- View all available tasks.
- Update existing tasks.
- Delete tasks.
- Search tasks by title.
- Filter tasks by status and priority.
- Sort tasks by creation date and due date.
- Dashboard displaying task statistics.
- Form validation.
- Backend API error handling.
- MongoDB database integration.

## 3. Technology Stack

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

### Development and Testing Tools
- Visual Studio Code
- Postman
- Git and GitHub
- Code0 VS Code Extension

## 4. Application Architecture

TaskFlow follows a client-server architecture using the MERN stack.

### Architecture Components

1. **Presentation Layer – React.js**
   - Displays the dashboard and task management interface.
   - Handles user interactions, search, filtering, sorting, and form validation.

2. **API and Application Layer – Node.js and Express.js**
   - Provides REST API endpoints.
   - Handles task creation, retrieval, updating, and deletion.
   - Processes requests through routes and controllers.

3. **Data Layer – MongoDB and Mongoose**
   - Stores task information.
   - Uses Mongoose schemas and models to structure and validate task data.

4. **Frontend-Backend Communication – Axios**
   - Sends HTTP requests from the React frontend to the Express backend.
   - Receives API responses and updates the interface.

### Application Flow

User → React Frontend → Axios HTTP Request → Express Routes → Controllers → Mongoose → MongoDB

The response travels back through the backend to the React frontend.

## 5. Project Structure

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
├── screenshots/
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Saivardhan09/TaskFlow.git
cd TaskFlow
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Use your own MongoDB connection string. Never commit your actual `.env` file or database credentials.

### Step 4: Start the Backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 6: Start the Frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 7. API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get task by ID |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/tasks/dashboard/stats` | Get dashboard statistics |

### Task Fields

| Field | Description |
|---|---|
| title | Task title |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task due date |
| createdAt | Task creation timestamp |
| updatedAt | Last update timestamp |

## 8. Screenshots and Demonstration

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

## 9. AI Development Experience – Code0

Code0, a VS Code AI development extension, was used during the development of TaskFlow to assist with code review, frontend analysis, and backend API testing analysis.

The purpose was to identify potential issues, understand code quality, and improve the reliability of the application.

Code0 was used as an assistant for reviewing and recommending improvements. Its suggestions were independently evaluated against the actual source code and application behavior before being considered.

## 10. Code0 Activities and Usage Report

### Activity 1: Backend Code Review

**File reviewed:** `server/controllers/taskController.js`

**Objective:** Review backend controller logic, code quality, validation, error handling, and possible security concerns.

**Prompt used in Code0:**

```text
Review this taskController.js file from my TaskFlow application.

Analyze the backend code quality, validation logic,
error handling, security concerns, and possible improvements.

Identify duplicated code, edge cases, and potential bugs.
Provide specific recommendations without modifying the code.
```

**Key findings from Code0:**

- Duplicate validation logic in create and update operations.
- Inconsistent error handling across controller methods.
- Missing validation for some task fields, including description and dueDate.
- Empty update requests could be accepted without changing data.
- Invalid MongoDB ObjectIds needed clearer handling.
- Dashboard statistics could potentially be optimized using aggregation.
- Internal error messages could expose implementation details.

**Independent verification and outcome:**

The suggestions were compared with the actual controller implementation. Existing CRUD operations and validation behavior were tested using Postman. The review helped identify areas for future improvements in validation, error handling, and maintainability.

### Activity 2: React Frontend Code Review

**File reviewed:** `client/src/pages/Tasks.jsx`

**Objective:** Analyze React code quality, state management, API integration, search, filtering, sorting, and possible UI issues.

**Prompt used in Code0:**

```text
Review this Tasks.jsx file from my TaskFlow React application.

Analyze:
1. React code quality and readability.
2. State management and useEffect usage.
3. API integration and error handling.
4. Search, filtering and sorting logic.
5. Possible UI bugs and performance issues.

Give specific findings and recommendations.
Do not modify the code.
```

**Key findings from Code0:**

- Duplicate form validation and handling logic.
- Sorting implementation could be simplified.
- Inconsistent validation messages.
- Error handling relied on alert messages.
- Separate loading states for individual operations could improve user experience.
- Memoization and pagination could be considered for larger task lists.
- Some state and form handling logic could be organized more clearly.

**Independent verification and outcome:**

The frontend was tested by creating, editing, deleting, searching, filtering, and sorting tasks. Dashboard functionality and API communication were also checked. Optional recommendations were distinguished from actual functional issues.

### Activity 3: Backend API Testing Analysis

**Files intended for review:**
- `server/routes/taskRoutes.js`
- `server/controllers/taskController.js`
- `server/models/Task.js`

**Objective:** Identify API testing scenarios, expected HTTP status codes, invalid inputs, and edge cases before deployment.

**Prompt used in Code0:**

```text
I am developing a MERN application called TaskFlow – Task Management System.

Review the backend API testing coverage for my application.

I will provide these files:
1. server/routes/taskRoutes.js
2. server/controllers/taskController.js
3. server/models/Task.js

Analyze the following:

1. Whether all CRUD API endpoints are covered.
2. Test cases for successful API requests.
3. Test cases for invalid inputs and missing fields.
4. Test cases for invalid MongoDB ObjectIds.
5. Test cases for tasks that do not exist.
6. Expected HTTP status codes for each scenario.
7. Edge cases that I may have missed.
8. Any important API testing scenarios required before deployment.

Provide a structured test case table with:
- Test Case ID
- API Endpoint
- Input
- Expected Status Code
- Expected Result

Do not modify my code. Only analyze and recommend test cases.
```

**Key findings from Code0:**

- Successful CRUD operations should be covered.
- Missing and invalid task titles should be tested.
- Invalid status and priority values should be tested.
- Invalid MongoDB ObjectIds and nonexistent task IDs should be tested.
- Empty update requests need an explicit expected behavior.
- Invalid dueDate values and database errors are important edge cases.
- API responses should use consistent error handling.

**Independent verification and outcome:**

The Code0 response indicated that it had received only `taskController.js`, rather than all three intended files. Therefore, the analysis was treated as a suggested test plan, not a complete review of the routes and model.

CRUD endpoints were independently tested using Postman, including successful creation, retrieval, updating, deletion, and dashboard statistics. Additional validation tests were performed for missing titles, short titles, and invalid status values.

### Overall Code0 Experience

Code0 helped identify potential improvements in backend logic, frontend maintainability, and API test coverage.

The development process involved:

1. Providing actual source code and specific review prompts.
2. Examining Code0's findings and recommendations.
3. Checking recommendations against the actual implementation.
4. Testing application behavior independently using the browser and Postman.
5. Separating confirmed issues from optional improvements and suggestions.

Code0 was used as a development assistant rather than relying on AI-generated recommendations without verification.

## 11. Author

Developed as part of a MERN Stack Software Developer Intern practical assessment.

**GitHub Repository:**  
https://github.com/Saivardhan09/TaskFlow
