import express from "express";
import sequelize from "./db.js";
import proRouter from "./router/student2Router.js";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app = express();

app.use(express.json());

app.use(cors());

sequelize.sync().then(()=>{
    console.log("database synced");
})

app.use("/stu2", proRouter)

app.listen(process.env.PORT, ()=>{
    console.log("server started");
})