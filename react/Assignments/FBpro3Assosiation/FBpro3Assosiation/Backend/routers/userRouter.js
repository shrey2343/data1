import { Router } from "express";
import User from "../models/user.js";
import Post from "../models/post.js";
import Profile from "../models/profile.js";

const userRouter = Router();

userRouter.post("/", async (req, res) => {
    try {
        const u = await User.create(req.body);
        console.log("user created");
        res.send(u);
    } catch (error) {
        console.log(error);
        res.send(error)
    }
})

userRouter.get("/getuser", async (req, res) => {
    try {
        const p = await User.findAll({
            include:[Post, Profile]
        })
        res.send(p);
    } catch (error) {
        console.log(error);
        res.send(error + "hello");
    }
})

export default userRouter;