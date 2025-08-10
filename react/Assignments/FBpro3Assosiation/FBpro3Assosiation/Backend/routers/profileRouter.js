import { Router } from "express";
import Profile from "../models/profile.js";

const profileRouter = Router();

profileRouter.post("/", async (req, res) => {
    try {
        const p = await Profile.create(req.body)
        console.log("profile created");
        res.send(p);
    } catch (error) {
        console.log(error);
        res.send(error)
    }
})

export default profileRouter;