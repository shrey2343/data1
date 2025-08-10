import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Profile = sequelize.define("Profile", {
    bio:DataTypes.STRING,
    age:DataTypes.INTEGER,
    userId:DataTypes.INTEGER
}); 

export default Profile;