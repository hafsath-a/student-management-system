# Student Management System

A beginner-friendly full-stack web application built to manage student records using React.js, Node.js and Express.js.

## Features

- Add new students
- View all student records
- Edit student details
- Delete individual students
- Delete all students with confirmation
- Search students by name
- Filter students by Pass or Fail status
- Sort students by highest and lowest marks
- View total students and average marks
- Display class topper
- Export student records as CSV
- Print student records
- Responsive design for mobile screens

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- REST API
- CORS

**Tools**
- Visual Studio Code
- Git
- GitHub
- npm

## Project Structure

```text
Student-Management-System/
├── backend/
│   ├── app.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    └── README.md
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Start the Backend

```bash
cd backend
npm install
node app.js
```

Backend runs at:

`http://localhost:3000`

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /students | Get all students |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete one student |
| DELETE | /students | Delete all students |

## Current Project Limitation

Student records are currently stored in an in-memory array on the backend. Data is reset when the backend server restarts. MongoDB integration is not included yet.

## Learning Outcomes

Through this project, I practised:

- React components and useState
- useEffect hook
- CRUD operations
- REST API integration
- Axios
- JavaScript array methods
- Form validation
- Responsive CSS design

---

**Project:** Student Management System  
**Status:** Completed (MongoDB integration can be added as a future improvement)