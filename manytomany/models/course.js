import sequelize from "../db.js";
import { DataTypes } from "sequelize";

const Course = sequelize.define("Course", {
    cid: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    courseName: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    timestamps: false
});

export default Course;
