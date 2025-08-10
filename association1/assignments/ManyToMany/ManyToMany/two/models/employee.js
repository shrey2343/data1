import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Student=sequelize.define("employee",{
    eid:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    employeeName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    employeeEmail:{
        type:DataTypes.STRING,
        allowNull:false
    },
    employeePosition:{
        type:DataTypes.STRING,
        allowNull:false
    }
},{
    timestamps:false
})
export default Student;
