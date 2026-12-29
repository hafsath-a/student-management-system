const express=require("express");
const cors=require("cors");
const app=express();
app.use(cors());
app.use(express.json());
let Students=[
    {id:1,name:"Ali",mark:90},
    {id:2,name:"Fadil",mark:96},
];
//get students
app.get("/students",(req,res)=>{
  res.json(Students);
});
//post students
app.post("/students",(req,res)=>{
    Students.push(req.body);
    res.json({message:"Student Added"});
});
// Delete all students
app.delete("/students", (req, res) => {
    Students = [];
    res.json({ message: "All Students Deleted!" });
});
//delete student
app.delete("/students/:id",(req,res)=>{
    const id=Number(req.params.id);
    Students=Students.filter(student=>student.id!=id);
    res.json({message:"Student Deleted!"});
});
// Update student
app.put("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = Students.findIndex(
        student => student.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    Students[index] = {
        ...Students[index],
        ...req.body
    };

    res.json({ message: "Student Updated!" });
});
//start server
app.listen(3000,()=>{
    console.log("Server Running...");
});