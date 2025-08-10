import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const User = sequelize.define("User", {
    name:DataTypes.STRING,
    email:DataTypes.STRING,
}) 

export default User;