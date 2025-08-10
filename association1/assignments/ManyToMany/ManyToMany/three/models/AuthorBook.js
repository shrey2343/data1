import sequelize from "../db.js";

const AuthorBook = sequelize.define("authorBook", {}, { timestamps: false });

export default AuthorBook;
