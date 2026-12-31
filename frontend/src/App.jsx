
import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function App() {

    // Student list
    const [students, setStudents] = useState([]);

    // Add student
    const [name, setName] = useState("");
    const [mark, setMark] = useState("");

    // Search, filter and sorting
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortOrder, setSortOrder] = useState("default");

    // Edit student
    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editMark, setEditMark] = useState("");

    // Success message
    const [message, setMessage] = useState("");

    // Automatically clear success message
    useEffect(() => {
        if (message === "") return;

        const timer = setTimeout(() => {
            setMessage("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [message]);

    // Get students from backend
    useEffect(() => {
        axios.get(API_URL + "/students")
            .then(response => {
                setStudents(response.data);
            })
            .catch(error => {
                console.log(error);
                alert("Unable to load students");
            });
    }, []);

    // Add student
    function addStudent() {

        if (name.trim() === "") {
            alert("Please enter student name");
            return;
        }

        if (
            mark === "" ||
            Number(mark) < 0 ||
            Number(mark) > 100
        ) {
            alert("Please enter marks between 0 and 100");
            return;
        }

        const newStudent = {
            name: name.trim(),
            mark: Number(mark)
        };

        axios.post(API_URL + "/students", newStudent)
            .then(response => {

                const savedStudent = response.data.student;

                setStudents(previousStudents => [
                    ...previousStudents,
                    savedStudent
                ]);

                setMessage("Student Added Successfully!");

                setName("");
                setMark("");
                setSearch("");
            })
            .catch(error => {
                console.log(error);
                alert("Unable to add student");
            });
    }

    // Select student for editing
    function editStudent(student) {
        setEditId(student.id);
        setEditName(student.name);
        setEditMark(student.mark);
    }

    // Update student
    function updateStudent() {

        if (editName.trim() === "") {
            alert("Please enter student name");
            return;
        }

        if (
            editMark === "" ||
            Number(editMark) < 0 ||
            Number(editMark) > 100
        ) {
            alert("Please enter marks between 0 and 100");
            return;
        }

        const updatedStudent = {
            name: editName.trim(),
            mark: Number(editMark)
        };

        axios.put(
            `${API_URL}/students/${editId}`,
            updatedStudent
        )
            .then(response => {

                const savedStudent = response.data.student;

                setStudents(previousStudents =>
                    previousStudents.map(student =>
                        student.id === editId
                            ? savedStudent
                            : student
                    )
                );

                setMessage("Student Updated Successfully!");

                setEditId(null);
                setEditName("");
                setEditMark("");
                setSearch("");
            })
            .catch(error => {
                console.log(error);
                alert("Unable to update student");
            });
    }

    // Delete student
    function deleteStudent(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        axios.delete(`${API_URL}/students/${id}`)
            .then(() => {

                setStudents(previousStudents =>
                    previousStudents.filter(
                        student => student.id !== id
                    )
                );

                setMessage("Student Deleted Successfully!");
            })
            .catch(error => {
                console.log(error);
                alert("Unable to delete student");
            });
    }

    // Delete all students
    function deleteAllStudents() {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete ALL students?"
        );

        if (!confirmDelete) {
            return;
        }

        axios.delete(API_URL + "/students")
            .then(() => {
                setStudents([]);
                setMessage("All Students Deleted Successfully!");
            })
            .catch(error => {
                console.log(error);
                alert("Unable to delete students");
            });
    }

    // Dashboard statistics
    const totalStudents = students.length;

    const averageMarks = students.length === 0
        ? 0
        : (
            students.reduce(
                (total, student) => total + Number(student.mark),
                0
            ) / students.length
        ).toFixed(2);

    // Find class topper
    const topper = students.length === 0
        ? null
        : students.reduce((top, student) =>
            Number(student.mark) > Number(top.mark)
                ? student
                : top
        );

    // Export students to CSV
    function exportStudents() {

        const csvData = [
            ["Student Name", "Marks", "Status"],

            ...students.map(student => [
                student.name,
                student.mark,
                student.mark >= 40 ? "Pass" : "Fail"
            ])
        ];

        const csvContent = csvData
            .map(row => row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(","))
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "student-records.csv";
        link.click();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    // Print student records
    function printStudents() {
        window.print();
    }

    // Search and filter students
    const filtered = students.filter(student => {

        const matchesSearch = student.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" ||
            (statusFilter === "Pass" && student.mark >= 40) ||
            (statusFilter === "Fail" && student.mark < 40);

        return matchesSearch && matchesStatus;
    });

    // Sort students
    const sortedStudents = [...filtered];

    if (sortOrder === "highest") {
        sortedStudents.sort((a, b) => b.mark - a.mark);
    }

    if (sortOrder === "lowest") {
        sortedStudents.sort((a, b) => a.mark - b.mark);
    }

    return (
        <div className="container">

            <h1>Student Management System</h1>

            {/* Success Message */}
            {message && (
                <div className="success-message">
                    {message}
                </div>
            )}

            {/* Dashboard Statistics */}
            <div className="stats-container">

                <div className="dashboard-card">
                    <h2>Total Students</h2>
                    <h1>{totalStudents}</h1>
                </div>

                <div className="dashboard-card">
                    <h2>Average Marks</h2>
                    <h1>{averageMarks}</h1>
                </div>

                <div className="dashboard-card">
                    <h2>Class Topper 🏆</h2>

                    {topper ? (
                        <>
                            <h1>{topper.name}</h1>
                            <p>{topper.mark} Marks</p>
                        </>
                    ) : (
                        <p>No students yet</p>
                    )}
                </div>

            </div>

            {/* Edit Student */}
            {editId !== null && (
                <div className="dashboard-card">

                    <h2>Edit Student</h2>

                    <input
                        type="text"
                        placeholder="Enter new name"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                    />

                    <input
                        type="number"
                        placeholder="Enter new marks"
                        value={editMark}
                        onChange={(e) => setEditMark(e.target.value)}
                    />

                    <button onClick={updateStudent}>
                        Update Student
                    </button>

                    <button onClick={() => {
                        setEditId(null);
                        setEditName("");
                        setEditMark("");
                    }}>
                        Cancel
                    </button>

                </div>
            )}

            {/* Add Student */}
            <div className="dashboard-card">

                <h2>Add New Student</h2>

                <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Enter student marks"
                    value={mark}
                    onChange={(e) => setMark(e.target.value)}
                />

                <button onClick={addStudent}>
                    Add Student
                </button>

            </div>

            {/* Search Students */}
            <div className="dashboard-card">

                <h2>Search Students</h2>

                <input
                    type="text"
                    placeholder="Search student by name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={() => setSearch("")}>
                    Clear Search
                </button>

                <button onClick={exportStudents}>
                    Export Students (CSV)
                </button>

                <button onClick={printStudents}>
                    Print Students
                </button>

                <button
                    onClick={deleteAllStudents}
                    style={{ backgroundColor: "#dc3545" }}
                >
                    Clear All Students
                </button>

            </div>

            {/* Pass / Fail Filter */}
            <div className="filter-buttons">

                <button onClick={() => setStatusFilter("All")}>
                    All Students
                </button>

                <button onClick={() => setStatusFilter("Pass")}>
                    Pass
                </button>

                <button onClick={() => setStatusFilter("Fail")}>
                    Fail
                </button>

            </div>

            {/* Sorting */}
            <div className="sort-buttons">

                <button onClick={() => setSortOrder("default")}>
                    Default Order
                </button>

                <button onClick={() => setSortOrder("highest")}>
                    Highest Marks
                </button>

                <button onClick={() => setSortOrder("lowest")}>
                    Lowest Marks
                </button>

            </div>

            {/* Student List */}
            <div className="dashboard-card">

                <h2>Student List</h2>

                {sortedStudents.length === 0 ? (
                    <p>No students found.</p>
                ) : (

                    <table className="student-table">

                        <thead>
                            <tr>
                                <th>Student Name</th>
                                <th>Marks</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {sortedStudents.map(student => (

                                <tr key={student.id}>

                                    <td>{student.name}</td>

                                    <td>{student.mark}</td>

                                    <td>
                                        <span className={
                                            student.mark >= 40
                                                ? "pass-status"
                                                : "fail-status"
                                        }>
                                            {student.mark >= 40 ? "Pass" : "Fail"}
                                        </span>
                                    </td>

                                    <td>
                                        <button onClick={() => editStudent(student)}>
                                            Edit
                                        </button>

                                        <button onClick={() => deleteStudent(student.id)}>
                                            Delete
                                        </button>
                                    </td>

                                </tr>

                            ))}
                        </tbody>

                    </table>

                )}

            </div>

        </div>
    );
}

export default App;
