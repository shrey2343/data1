import express from "express";
import cors from "cors";
import User from "./models/user.js";
import Post from "./models/post.js";
import sequelize from "./db.js";
import Profile from "./models/profile.js";
import postRouter from "./routers/postRouter.js";
import profileRouter from "./routers/profileRouter.js";
import userRouter from "./routers/userRouter.js";

const app = express();

app.use(cors());
app.use(express.json());



User.hasMany(Post, {foreignKey:"userId", onDelete:"CASCADE"});
Post.belongsTo(User, {foreignKey:"userId"});

User.hasOne(Profile, {foreignKey:"userId", onDelete:"CASCADE"});
Profile.belongsTo(User, {foreignKey:"userId"});



sequelize.sync().then(()=>{
    console.log("databse synced");
})



app.use("/user", userRouter)
app.use("/post", postRouter)
app.use("/profile", profileRouter)






app.listen(3000, ()=>{
    console.log("server started");
})