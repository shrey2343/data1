import express from 'express';
import User from './models/user.js';
import Profile from './models/profile.js';
import sequelize from './db.js';

const app = express();
app.use(express.json());


User.hasOne(Profile, { foreignKey: 'uid',onDelete:'CASCADE' });
Profile.belongsTo(User, { foreignKey: 'uid',onDelete:'CASCADE' });


sequelize.sync({ force: false }).then(() => {
  console.log("Database Synced");
});


app.post('/create', async (req, res) => {
  console.log("Arre bhai", req.body);
  const { username, Profile: profileData } = req.body;

  try {
    const newUser = await User.create(
      {
        username,
        Profile: profileData
      },
      {
        include: [Profile]
      }
    );
    res.status(201).json({ user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).send("Some mistake is there");
  }
});


app.get("/user/:id", async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { include: Profile });
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error is there");
  }
});


app.put("/user/:id", async (req, res) => {
  const { username, profile } = req.body;
  try {
    const user = await User.findByPk(req.params.id, { include: Profile });

    if (!user) {
      return res.status(404).send("User not found");
    }

    
    if (username) {
      user.username = username;
      await user.save();
    }

    
    if (profile ) {
      if (profile.bio) {
        user.Profile.bio = profile.bio;
      }
      if (profile.age) {
        user.Profile.age = profile.age;
      }
      await user.Profile.save();
    }

    res.json( "User and profile is updated " );
  } catch (err) {
    console.error(err);
    res.status(500).send("Error is there");
  }
});
app.delete("/user/:id",async (req,res)=>{
  try {
    const user = await User.findByPk(req.params.id, { include: Profile });

    if (!user) {
      return res.status(404).send("User not found");
    }
    await user.destroy();
    res.send("user deleted")
  }
  
    catch(err){
      res.send("error is there")
    }

})
app.listen(3000, () => {
  console.log("Server started");
});
