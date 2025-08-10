import express from "express";
import sequelize from "./db.js";
import Course from "./models/course.js";
import Student from "./models/student.js";
import StudentCourse from "./models/studentcourse.js";

const app = express();
app.use(express.json());

sequelize.sync({ force: false }).then(() => {
    console.log("Database synced");
});

Student.belongsToMany(Course, { through: StudentCourse, foreignKey: 'studentId' });
Course.belongsToMany(Student, { through: StudentCourse, foreignKey: 'courseId' });


app.post("/students", async (req, res) => {
    const { studentName } = req.body;
    try {
        const student = await Student.create({ studentName });
        res.status(201).json(student);
    } catch (error) {
        
        res.status(500).json({ error: "Internal server error" });
    }
});
app.post("/course", async (req, res) => {
    const { courseName } = req.body;
    try {
        const course = await Course.create({ courseName });
        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

app.post("/student/:id/enroll", async (req, res) => {
    const studentId = req.params.id;
    try {
        const student = await Student.findByPk(req.params.id);
        const { courseIds } = req.body;
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        const courses = await Course.findAll({ where: { cid: courseIds } });
        await student.addCourses(courses);
        res.status(201).json({ message: "Student enrolled in course" });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});
app.get("/student/:id", async (req, res) => {
    
    try {
        const student = await Student.findByPk(req.params.id, {
            include: Course 
        });
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.json(student);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});
app.get("/courses", async (req, res) => {
    try {
        const courses = await Course.findAll();
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});
app.get("/student/:id/courses", async (req, res) => {
    const studentId = req.params.id;
    try {
        const student = await Student.findByPk(studentId, {
            include: Course
        });
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(200).json(student.Courses);
    } catch (error) {
        res
        .status(500).json({ error: "Internal server error" });
    }
});
app.get("/course/:id/students", async (req, res) => {
    const courseId = req.params.id;
    try {
        const course = await Course.findByPk(courseId, {
            include: Student
        });
        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }
        res.status(200).json(course.Students);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});
app.delete("/student/:id", async (req, res) => {
    const studentId = req.params.id;
    try {
        const student = await Student.findByPk(studentId);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        await student.destroy();
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});
app.delete("/course/:id", async (req, res) => {
    const courseId = req.params.id;
    try {
        const course = await Course.findByPk(courseId);
        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }
        await course.destroy();
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

app.put("/student/:id", async (req, res) => {
    const studentId = req.params.id;    
    const { studentName } = req.body;
    try {
        const student = await Student.findByPk(studentId);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        student.studentName = studentName;
        await student.save();
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});
app.put("/course/:id", async (req, res) => {
    const courseId = req.params.id;    
    const { courseName } = req.body;
    try {
        const course = await Course.findByPk(courseId);
        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }
        course.courseName = courseName;
        await course.save();
        res.status(200).json(course);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(3000, () => {
    console.log("Server started");
});

