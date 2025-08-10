import express from "express";
import cors from "cors";
import { Sequelize, DataTypes } from "sequelize";

const app = express();
app.use(cors());
app.use(express.json());

const sequelize = new Sequelize("fullstack", "root", "Shrey@2343", {
  host: "localhost",
  dialect: "mysql",
});

const User = sequelize.define("user", {
  name: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING },
});

const Post = sequelize.define("post", {
  title: { type: DataTypes.STRING },
  content: { type: DataTypes.STRING },
});
// Associations
User.hasMany(Post);
Post.belongsTo(User);

await sequelize.sync();
console.log("DB Connected ✅");

// Add new user
app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).send("Error creating user");
  }
});

// Add new post
app.post("/posts", async (req, res) => {
  try {
    const post = await Post.create(req.body); // expects { title, content, userId }
    res.json(post);
  } catch (err) {
    res.status(500).send("Error creating post");
  }
});

// Get all users with their posts
app.get("/users", async (req, res) => {
  try {
    const users = await User.findAll({ include: Post });
    res.json(users);
  } catch (err) {
    res.status(500).send("Error fetching users");
  }
});
app.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).send("User not found");

    await user.destroy();
    res.send("User deleted");
  } catch (err) {
    res.status(500).send("Error deleting user");
  }
});
app.delete("/posts/:id", async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).send("Post not found");

    await post.destroy();
    res.send("Post deleted");
  } catch (err) {
    res.status(500).send("Error deleting post");
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000 ");
});