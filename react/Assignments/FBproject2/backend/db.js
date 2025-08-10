import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config()

const sequelize = new Sequelize(process.env.DB_database, process.env.DB_user, process.env.DB_password, {
    host:process.env.DB_host,
    dialect:process.env.DB_dialect
})

export default sequelize;