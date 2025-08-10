import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const EmployeeProject = sequelize.define("employeeProject", {

}, {
    timestamps: false
});

export default EmployeeProject;
