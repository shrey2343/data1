// Assignment 1: Student Management System
// Scenario:
// You are building a basic API to manage students in a coaching center. Store student details in an array.

// let students = [
//   { id: 1, name: "Rahul", age: 20 },
//   { id: 2, name: "Priya", age: 22 }
// ];
// Requirements:
// GET /students → Return all students.

// GET /students/:id → Return student by ID.

// POST /students → Add a new student.

// PATCH /students/:id → Update the age or name of a student.

// DELETE /students/:id → Delete a student by ID.


import express from "express";

let app = express();

app.use(express.json())
let students = [
  { id: 1, name: "Rahul", age: 20 },
  { id: 2, name: "Priya", age: 22 }
];

// GET /students → Return all students.
app.get("/allstudents", (req, res)=>{
    res.json(students);
    console.log("all students are called");
})

// GET /students/:id → Return student by ID.
app.get("/student/:id", (req, res)=>{
    let id = parseInt(req.params.id);

    // console.log(id);

    let user = students.filter((curUser)=> {
        return curUser.id == id;
    })
   // console.log(user.length);
    
    if(user.length<1){
        console.log("student not found");
        res.status(404).send("student not found");
    }else{
        res.json(user);
    }
})


// POST /students → Add a new student.
app.post("/addstudent", (req, res)=>{
    let id = req.body.id;
    let name = req.body.name;
    let age = req.body.age;
    students.push({id, name, age});
    res.status(200).json({id, name, age});
    console.log("student added succesefully");
})


app.put("/update/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, age } = req.body;

    const index = students.findIndex(x => x.id === id);

    if (index != -1) {
         students[index].name = name;
         students[index].age = age;
        res.status(200).send("Student updated successfully");
    } else {
        res.status(404).send("Student not found");
    }
});


// DELETE /students/:id → Delete a student by ID.
app.delete("/deletestudent/:id", (req, res)=>{
    let id = Number(req.params.id);
    let idx = students.findIndex(curStu=>curStu.id == id);

    if (idx >= 0) {
        students.splice(idx, 1);
        res.status(200).send("student deleted")
        console.log("student delete succesfully");
    } else {
        res.status(404).send("student not found")
        console.log("student not found");
    }
})


app.listen(8000);