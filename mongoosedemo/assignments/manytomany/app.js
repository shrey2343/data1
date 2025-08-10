import mongoose from "mongoose";
import express from "express";
import Student from "./models/student.js";
import Department from "./models/department.js";

const app = express();
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/newdb')
  .then(() => console.log("Database connected"))
  .catch((err) => console.log("Error in connection", err));


app.post("/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    const savedStudent = await student.save();

    
    if (req.body.departments?.length > 0) {
      await Department.updateMany(
        { _id: { $in: req.body.departments } },
        { $addToSet: { students: savedStudent._id } }
      );
    }

    res.status(201).send(savedStudent);
  } catch (error) {
    res.status(400).send(error);
  }
});


app.post("/departments", async (req, res) => {
  try {
    const department = new Department(req.body);
    const savedDepartment = await department.save();

    if (req.body.students?.length > 0) {
      await Student.updateMany(
        { _id: { $in: req.body.students } },
        { $addToSet: { departments: savedDepartment._id } }
      );
    }

    res.status(201).send(savedDepartment);
  } catch (error) {
    res.status(400).send(error);
  }
});

app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().populate("departments");
    res.status(200).send(students);
  } catch (error) {
    res.status(400).send(error);
  }
});


app.get("/departments", async (req, res) => {
  try {
    const departments = await Department.find().populate("students");
    res.status(200).send(departments);
  } catch (error) {
    res.status(400).send(error);
  }
});

app.put("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).send(student);
  } catch (error) {
    res.status(400).send(error);
  }
});


app.put("/departments/:id", async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).send(department);
  } catch (error) {
    res.status(400).send(error);
  }
});


app.delete("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).send("Student not found");

    await Department.updateMany(
      { students: student._id },
      { $pull: { students: student._id } }
    );

    res.status(200).send(student);
  } catch (error) {
    res.status(400).send(error);
  }
});


app.delete("/departments/:id", async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) return res.status(404).send("Department not found");

    await Student.updateMany(
      { departments: department._id },
      { $pull: { departments: department._id } }
    );

    res.status(200).send(department);
  } catch (error) {
    res.status(400).send(error);
  }
});



app.listen(3000, () => {
  console.log("Server started");
});
