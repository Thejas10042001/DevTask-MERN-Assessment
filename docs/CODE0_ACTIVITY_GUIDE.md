# Code0 activity guide for DevTask

This guide is a working aid for the practical assessment. Use the Code0 VS Code extension on this actual repository. The activity log must describe what you genuinely did; do not copy the example outcomes as if they already happened.

## Before using Code0

1. Open this repository in VS Code.
2. Confirm the Code0 extension is enabled and signed in, if sign-in is required.
3. Keep the extension conversation/history available so you can accurately describe the work later.
4. Ask Code0 to explain or review existing code before asking it to generate large changes.

## Five focused Code0 tasks

### 1. Understand the architecture

Prompt:

> Inspect this DevTask repository without modifying files. Explain the frontend/backend folder structure, identify the entry point for each application, and describe how the React UI communicates with the Express API. Cite the exact file paths and functions you used as evidence.

Independent verification:
- Open `frontend/src/main.jsx` and `frontend/src/App.jsx`.
- Open `backend/server.js` and `backend/routes/taskRoutes.js`.
- Confirm the paths and flow yourself.

### 2. Trace the create-task workflow

Prompt:

> Trace a task creation request from the React form to MongoDB. Follow the code through TaskForm, taskApi, the Express route, controller, validation helper, and Mongoose model. Identify the request payload, validation checks, success response, and error path. Do not modify any files.

Independent verification:
- Follow the named files in VS Code.
- Confirm that the form's field names match the API and schema fields.
- Check the HTTP status used for successful creation and validation failure.

### 3. Review validation and edge cases

Prompt:

> Review backend/utils/validateTask.js and backend/tests/taskValidation.test.js. Identify missing boundary tests for title length, unsupported fields, invalid status or priority, description type/length, and due-date parsing. Suggest specific test cases, but do not change files until I approve them.

Independent verification:
- Inspect each proposed test before adding it.
- Run `npm test` from the backend directory.
- Record the actual test count and pass/fail result.

### 4. Investigate a real issue

Prompt:

> Review the task edit form and date handling in frontend/src/components/TaskForm.jsx. Look for timezone-related date changes when an existing task is edited. Explain a reproducible example and propose the smallest safe fix. Do not modify the file yet.

Independent verification:
- Compare the existing saved date with the date shown in the edit form.
- Reproduce the behavior with a test task if possible.
- Review the diff and test the corrected behavior locally.

### 5. Review reliability and security

Prompt:

> Review this MERN application for practical reliability and security risks. Focus on API input validation, MongoDB query construction, error handling, CORS, secrets, request size, and frontend error states. Rank findings by severity, cite exact files/lines, and distinguish confirmed issues from suggestions. Do not modify files.

Independent verification:
- Check every reported location yourself.
- Confirm that no real `.env` file or database credential is committed.
- Test the relevant behavior before recording a fix as complete.

## Activity record

Complete this table only after doing each activity in Code0.

| Date | Activity | Prompt/action used | Code0 output that was useful | What I verified independently | Change made / outcome |
|---|---|---|---|---|---|
| | Architecture walkthrough | | | | |
| | Create-task workflow trace | | | | |
| | Validation review | | | | |
| | Date-handling investigation | | | | |
| | Reliability/security review | | | | |

## Evidence to retain

- One screenshot showing the Code0 extension in VS Code.
- Screenshots or copied excerpts of the actual Code0 conversations for at least 3–5 activities.
- Test output from the local terminal.
- Git diff or commit links for any code changes made after reviewing Code0 suggestions.

Do not include API keys, database passwords, private customer data, or other secrets in screenshots or logs.
