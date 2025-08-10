import { DataTypes } from "sequelize";
import sequelize from "../db.js";
const Course=  sequelize.define("Course",{
    cid:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    courseName:{
        type:DataTypes.STRING,
        allowNull:false
    }
},{
    timestamps:false
})
export default Course;