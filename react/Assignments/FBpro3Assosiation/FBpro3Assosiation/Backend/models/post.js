import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Post = sequelize.define("Post", {
    title:DataTypes.STRING,
    content:DataTypes.STRING,
    userId:DataTypes.INTEGER
},
{
    timestamps:false
}
);

export default Post;