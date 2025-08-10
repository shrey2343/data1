import mongoose from "mongoose";
import express from "express";
import User from "./models/user.js";
import Profile from "./models/profile.js";

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/newdb').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});


app.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    const user1 = await user.save();
    res.status(201).send(user1);
  } catch (error) {
    res.status(400).send(error);
  }
});

app.post("/profiles", async (req, res) => {
  try {
    const profile = new Profile(req.body);
    const profile1 = await profile.save();
    res.status(201).send(profile1);
  } catch (error) {
    res.status(400).send(error);
  }
});

app.get("/users", async (req, res) => {
  try {
    const users = await User.find().populate('profile');
    res.status(200).send(users);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.get("/profiles", async (req, res) => {
  try {
    const profiles = await Profile.find().populate('user');
    res.status(200).send(profiles);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.put("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.status(200).send(user);
  } catch (error) {
    res.status(400).send(error);
  }
});

app.put("/profiles/:id", async (req, res) => {
  try {
    const profile = await Profile.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!profile) {
      return res.status(404).send("Profile not found");
    }
    res.status(200).send(profile);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.status(200).send(user);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.delete("/profiles/:id", async (req, res) => {
  try {
    const profile = await Profile.findByIdAndDelete(req.params.id);
    if (!profile) {
      return res.status(404).send("Profile not found");
    }
    res.status(200).send(profile);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.listen(3000, () => {
  console.log("Server started");
});