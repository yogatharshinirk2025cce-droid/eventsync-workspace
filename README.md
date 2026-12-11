# EventSync AI – Smart Event Management & Collaboration Platform

EventSync AI is a full-stack event management and collaboration platform designed to simplify event planning, task tracking, and team coordination through a centralized dashboard.

**Project Status:** Development in Progress

## Overview

EventSync AI provides a centralized workspace where users can manage events, organize tasks, and coordinate team members. It uses a React frontend and a Node.js backend with MongoDB for data storage.

## Features

- **Dashboard:** Overview of events, tasks, and workspace activity.
- **User Authentication:** User login and registration with JWT-based authentication.
- **Event Management:** Create, view, update, and delete events.
- **Task Management:** Create and manage tasks with status and priority.
- **Team Members:** Add, view, edit, and delete team member records.
- **Protected APIs:** Authentication middleware for secured backend routes.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Testing | Postman |
| Version Control | Git, GitHub |

## Project Structure

```text
eventsync-workspace/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yogatharshinirk2025cce-droid/eventsync-workspace.git
cd eventsync-workspace
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Routes

| Module | Endpoint | Methods |
|---|---|---|
| Authentication | `/api/auth/register` | POST |
| Authentication | `/api/auth/login` | POST |
| Events | `/api/events` | GET, POST |
| Events | `/api/events/:id` | PUT, DELETE |
| Tasks | `/api/tasks` | GET, POST |
| Tasks | `/api/tasks/:id` | PUT, DELETE |
| Team Members | `/api/team-members` | GET, POST |
| Team Members | `/api/team-members/:id` | PUT, DELETE |

Protected endpoints require a valid JWT access token.

## Future Enhancements

- AI-powered event recommendations and scheduling.
- Real-time team collaboration.
- Email and event reminders.
- Advanced analytics and reporting.
- Improved UI and responsive design.

## Author

**Yoga Tharshini R K**

B.E. Computer and Communication Engineering

Sri Eshwar College of Engineering

## Repository

[EventSync AI – GitHub](https://github.com/yogatharshinirk2025cce-droid/eventsync-workspace)

---

*Developed as a full-stack development project.*
