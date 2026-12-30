# Student Management System

A full-stack Student Management System built using the MERN stack.

## Features

- Add new students
- View all students
- Edit student details
- Delete individual students
- Delete all students
- Search students by name
- Filter students by Pass/Fail
- Sort students by marks
- Display student statistics
- Identify class topper
- Export student data to CSV
- Print student records
- Store student data permanently using MongoDB

## Technologies Used

**Frontend**
- React.js
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

**Tools**
- VS Code
- Git
- GitHub
- npm
- Thunder Client

## Project Structure

```text
Student-Management-System/
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── .env
│   ├── app.js
│   ├── db.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/hafsath-a/student-management-system.git
```

### 2. Install backend dependencies

```bash
cd student-management-system/backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Replace the example with your own MongoDB Atlas connection string.

### 4. Start the backend

```bash
node app.js
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd student-management-system/frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | Get all students |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |
| DELETE | /students | Delete all students |

## Learning Outcomes

- Developed a full-stack web application.
- Practised React components and state management.
- Created REST APIs using Express.js.
- Connected a backend application to MongoDB Atlas.
- Implemented CRUD operations.
- Used Axios for frontend-backend communication.
- Used Git and GitHub for version control.