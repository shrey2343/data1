import express from 'express';
import mongoose from 'mongoose';
import User from './models/user.js';
import Post from './models/post.js';

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/onetomany').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});

app.use(express.json());

app.post('/users', async (req, res) => {
  try { 
    const user = new User(req.body);
    const user1 = await user.save();
    res.json(user1);
  } catch (err) {
    res.status(400).send("error is there");
  }
});
app.post ('/posts', async (req, res) => {
  try {
    const post = new Post(req.body);
    const post1 = await post.save();
    res.json(post1);
  } catch (err) {
    res.status(400).send("error is there");
  }
});
app.delete('/posts/:id', async (req, res) => {
  try { 
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }
    res.json(post);
  } catch (err) {
    res.status(500).send("Error deleting post");
  }
});



app.get('/posts', async (req, res) => {
  try {
    const posts = await Post.find().populate('user');
    res.json(posts);
  } catch (err) {
    res.status(500).send("Error fetching posts");
  }
});


app.get('/users', async (req, res) => {
  try {
    const users = await User.find().populate('posts');
    res.json(users);
  } catch (err) {
    res.status(500).send("Error fetching users");
  }
});

app.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.json(user);
  } catch (err) {
    res.status(400).send("Error updating user");
  }
});






app.listen(3000, () => {
  console.log('Server started');
});
