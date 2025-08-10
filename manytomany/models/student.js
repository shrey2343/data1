import sequelize from "../db.js";
import { DataTypes } from "sequelize";

const Student = sequelize.define("Student", {
    sid: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    studentName: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    timestamps: false
});

export default Student;
