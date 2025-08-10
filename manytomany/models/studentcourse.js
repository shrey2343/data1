import sequelize from "../db.js";
import { DataTypes } from "sequelize";

const StudentCourse = sequelize.define("studentcourse", {
    
}, {
    timestamps: false
});

export default StudentCourse;
