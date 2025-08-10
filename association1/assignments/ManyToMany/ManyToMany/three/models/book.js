import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Book = sequelize.define("book", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: DataTypes.STRING,
  genre: DataTypes.STRING,
  publishedYear: DataTypes.INTEGER
}, {
  timestamps: false
});

export default Book;
