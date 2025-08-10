import express from 'express';
import mongoose from 'mongoose';
import User from './models/user.js';


const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/userdemo').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});

app.post('/users', async (req, res) => {
  try {         
    const user = new User(req.body);
    const user1 = await user.save();
    res.status(201).send(user1);
  } catch (err) {
    res.status(400).send("error is there");
  }
});
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).send(users);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
app.get('/users/:id', async (req, res) => {
  try { 
    const user = await User.findById(req.params.id);
    if (!user) {
        return res.status(404).send("User not found");
    }
    res.status(200).send(user);
  } catch (err) {
    res.status(500).send("error is there");
  }
});

app.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.status(200).send(user);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
app.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.status(200).send(user);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
app.get('/users/name/:name', async (req, res) => {
  try {
    const user = await User.findOne({ name: req.params.name });

    if (!user) {
      return res.status(404).send("User not found");
    }

    
    res.status(200).json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal server error");
  }
});


app.listen(3000, () => {
  console.log('Server started');
});