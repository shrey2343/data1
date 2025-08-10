import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Author = sequelize.define("author", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  nationality: DataTypes.STRING
}, {
  timestamps: false
});

export default Author;
