require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const Student = require("./models/Student");

const app = express();

app.use(cors());
app.use(express.json());

// GET all students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        const formattedStudents = students.map(student => ({
            id: student._id.toString(),
            name: student.name,
            mark: student.mark
        }));

        res.json(formattedStudents);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching students"
        });
    }
});

// ADD student
app.post("/students", async (req, res) => {
    try {
        const newStudent = new Student({
            name: req.body.name,
            mark: req.body.mark
        });

        const savedStudent = await newStudent.save();

        res.status(201).json({
            message: "Student Added",
            student: {
                id: savedStudent._id.toString(),
                name: savedStudent.name,
                mark: savedStudent.mark
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding student"
        });
    }
});

// DELETE one student
app.delete("/students/:id", async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student Deleted!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting student"
        });
    }
});

// DELETE all students
app.delete("/students", async (req, res) => {
    try {
        await Student.deleteMany({});

        res.json({
            message: "All Students Deleted!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting students"
        });
    }
});

// UPDATE student
app.put("/students/:id", async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                mark: req.body.mark
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student Updated!",
            student: {
                id: updatedStudent._id.toString(),
                name: updatedStudent.name,
                mark: updatedStudent.mark
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating student"
        });
    }
});

// START SERVER
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server Running on port ${PORT}`);
    });
});