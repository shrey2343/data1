import { DataTypes } from "sequelize";
import sequelize from "../db.js";
const Student=sequelize.define("Student",{
    sid:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    studentName:{
        type:DataTypes.STRING,
        allowNull:false
    }
},{
    timestamps:false
})
export default Student;
