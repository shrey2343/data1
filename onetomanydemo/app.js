import express from 'express';
import User from './models/user.js';
import sequelize from './db.js';
import Post from './models/post.js';
import { Op } from 'sequelize';

const app = express();
app.use(express.json());


User.hasMany(Post, { foreignKey: 'userId',onDelete:'CASCADE' });
Post.belongsTo(User, { foreignKey: 'userId',onDelete:'CASCADE' });


sequelize.sync({ force: false}).then(() => {
  console.log("Database Synced");
});


app.post('/createuser', async (req, res) => {
  
  const { username } = req.body;
  if(!username){
    res.status(400).send("username to chahiye")
  }

  try {
    const user = await User.create({username});
    res.status(201).json("user created");
  } catch (err) {
    console.error(err);
    res.status(500).send("error agyi");
  }
});

app.post('/users/:id/post', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).send("User not found");
    }

    const post = await Post.create({
      title: req.body.title,      
      content: req.body.content,  
      userId: req.params.id
    });

    res.status(201).json(post);  
  } catch (err) {
    console.error(err); 
    res.status(500).send("An error occurred while creating the post");
  }
});



app.get('/users', async (req, res) => {
  try {
    const users = await User.findAll();
    ({include:Post})
    res.json(users);
  } catch (err) {
    
    res.status(500).send("some error is there");
  }
});


app.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { include: Post });
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.json(user);
  } catch (err) {
    res.status(500).send("Error fetching user");
  }
});
app.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    const { username } = req.body;
    if (username) {
      user.username = username;
      
    }
    await user.save();
    res.json("user updated");
  } catch (err) {
    res.send("Error updating user");
  }
});
app.put('/posts/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }

    const { title, content } = req.body;
    if (title) {
      post.title = title;
    }
    if (content) {
      post.content = content;
    }

    await post.save();
    res.send("Post updated");
  } catch (err) {
    res.status(500).send("Error updating post");
  }
});
app.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).send("User not found");
    }
    await user.destroy();
    res.send("User deleted");
  } catch (err) {
    res.send("Error deleting user");
  }
});
app.delete('/users/:id/post/:postId', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.postId);
    if (!post) {
      return res.status(404).send("Post not found");
    }
    await post.destroy();
    res.send("Post deleted");
  } catch (err) {
    res.status(500).send("Error deleting post");
  }
});
app.get('/post/byusername/:name', async (req, res) => {
  try {
    const username = req.params.name;

    const user = await User.findOne({
      where: { username: username },
      
      include: Post 
    });

    if (!user) {
      return res.status(404).send("User not found");
    }

    res.json({
      posts: user.Posts 
    });
    
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching posts");
  }
});
app.get('/post/bytitle/:title', async (req, res) => {
  try {
    const tit = req.params.title;
    const posts = await Post.findAll({
      where: {
        title: {
          [Op.like]: `%${tit}%`
        }
      }
    });
    if (!posts || posts.length === 0) {
      return res.status(404).send("title not found");
    }
    res.json(posts);
  } catch (error) {
    res.status(500).send("Error fetching posts");
  }
});

app.listen(3000, () => {
  console.log("Server started");
});

