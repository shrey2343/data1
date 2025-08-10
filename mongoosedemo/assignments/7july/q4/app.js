import express from 'express'
import mongoose from 'mongoose'
import Student from './models/student.js';

const app=express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/assignmentOnMongoDB').then(()=>{
    console.log("database connected");
}).catch((err)=>{
    console.log("error in connection");
});

app.post('/students',async(req,res)=>{
    try{
        const stu=new Student(req.body);
        const student=await stu.save();
        res.status(201).json(student);
    }catch(err){
        res.status(500).send("error is there");
    }
})

//READ//
app.get('/students',async(req,res)=>{
    try{
        const student=await Student.find();
        res.json(student);
    }catch(err){
        res.status(500).send("error is there");
    }
})

app.get('/student/failed', async (req, res) => {
    try {
        const student = await Student.find({ isPassed:false });
        if (!student) {
            return res.status(404).json({ error: "book not found" });
        }
        res.json(student);
    } catch (err) {
        console.log(err); 
        res.status(500).send("error is there");
    }
});

app.get('/student/marks/60', async (req, res) => {
    try {
        const student = await Student.find({ marks: { $gt: 60 } }); 
        res.json(student);
    } catch (err) {
        console.log(err);
        res.status(500).send("error is there");
    }
});


//UPDATE//

app.put('/student/:rollNumber',async(req,res)=>{
    try{
        const student=await Student.updateOne({rollNumber:req.params.rollNumber},req.body,{
            new:true,
            runValidators:true
        })
        res.json(student);

    }catch(err){
        console.log(err);
        res.status(500).send("error is there");
    }
});

app.put('/students/update-grades', async (req, res) => {
    try {
        const students = await Student.find();

        for (let student of students) {
            let grade = "";
            if (student.marks >= 90) grade = "A+";
            else if (student.marks >= 75) grade = "A";
            else if (student.marks >= 60) grade = "B";
            else if (student.marks >= 40) grade = "C";
            else grade = "F";

            student.grade = grade;
            student.isPassed = student.marks >= 40;

            await student.save(); // Save updated grade and pass status
        }

        res.send("Grades and pass status updated for all students.");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating grades");
    }
});

//delete

app.delete('/students/delete-failed', async (req, res) => {
    try {
        const result = await Student.deleteMany({ isPassed: false });
        res.send("deleted.");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting failed students.");
    }
});

app.delete('/students/delete/:rollNumber', async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({ rollNumber: req.params.rollNumber });
        if (student) {
            res.send("deleted.");
        } else {
            res.status(404).send("Student not found.");
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting student.");
    }
});

app.listen(3000,()=>{
    console.log("server started");
});
