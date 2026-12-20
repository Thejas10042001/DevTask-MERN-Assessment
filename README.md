# DevTask — MERN Task Manager

A full-stack task management application built with MongoDB, Express, React, and Node.js.

## Features

- Create, view, update, and delete tasks
- Set task status and priority
- Add due dates and descriptions
- Search tasks and filter by status
- Dashboard counts for task progress
- Server-side request validation and centralized error handling

## Technology

- Frontend: React, Vite
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- API: REST

## Project structure

```text
DevTask/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    tests/
    utils/
    server.js
  frontend/
    src/
      components/
      services/
    index.html
    vite.config.js
  README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB local instance or MongoDB Atlas connection string

## Setup

### 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set the MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/devtask_db
CLIENT_ORIGIN=http://localhost:5173
```

Start the API:

```bash
npm run dev
```

Health endpoint: `http://localhost:5000/api/health`

### 2. Frontend

In another terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Tests

Backend validation tests:

```bash
cd backend
npm test
```

Verification note: the nine backend validation unit tests pass with Node's built-in test runner. These tests exercise the validation helper; they do not verify MongoDB connectivity, the running HTTP API, or browser end-to-end behavior. Run the full application locally before treating it as fully verified.

## API overview

Base URL: `/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/tasks` | List tasks, with supported search/filter query parameters |
| POST | `/tasks` | Create a task |
| GET | `/tasks/:id` | Retrieve one task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/health` | API health check |

## Validation and error handling

The API validates task input before persistence and uses centralized error handling for consistent error responses. Do not place database credentials in source control. The real `.env` file is ignored by Git; use `.env.example` as the template.

## Current scope and limitations

- This is a single-user task manager; authentication and role-based access are not included.
- No pagination is currently included.
- Automated backend validation tests do not replace live MongoDB integration, browser testing, or manual acceptance testing.
- Add screenshots and a short demo only after running the app locally.

## Code0 development notes

The assessment asks for a genuine account of how Code0 was used. Use the [Code0 activity guide](docs/CODE0_ACTIVITY_GUIDE.md) to run 3–5 focused activities, then record the prompts/actions performed, what Code0 suggested, what you independently inspected or tested, and the outcome. Do not claim usage or verification that did not happen.

Suggested activity log:

| Task | What Code0 helped with | What I independently checked | Outcome |
|---|---|---|---|
| 1. Understand project structure | Fill in after actual use | Inspect relevant folders/files | Fill in |
| 2. Trace task API flow | Fill in after actual use | Follow route → controller → model | Fill in |
| 3. Review input validation | Fill in after actual use | Run validation tests and inspect edge cases | Fill in |
| 4. Investigate an issue | Fill in after actual use | Reproduce and verify the fix | Fill in |
| 5. Review documentation or tests | Fill in after actual use | Confirm instructions and test outcomes | Fill in |

## Submission checklist

- [ ] Configure a working MongoDB URI in local `.env`
- [ ] Install dependencies in both folders
- [ ] Start backend and frontend
- [ ] Verify create/read/update/delete in the browser
- [ ] Run backend tests and record the actual result
- [ ] Use Code0 and complete the activity log with real observations
- [ ] Add screenshots and demo link, if available
- [ ] Review the repository for secrets before submission
