import { Router } from "express";
import Post from "../models/post.js";

const postRouter = Router();

postRouter.post("/", async (req, res) => {
    try {
        const p = await Post.create(req.body)
        console.log("post created");
        res.send(p);
    } catch (error) {
        console.log(error);
        res.send(error);
    }
})

export default postRouter