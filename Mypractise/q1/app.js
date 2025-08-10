import express from 'express';
import mongoose from 'mongoose';
import User from './models/user.js';
import Profile from './models/profile.js'
import userRoutes from './routes/userRoutes.js'
import profileRoutes from './routes/profileRoutes.js'

const app = express();
app.use(express.json());

mongoose.connect( 'mongodb://127.0.0.1:27017/practise').then(()=>{
    console.log("database connected")
}).catch((err)=>{
    console.log(err+"error in connection")
}
)
app.use('/users',userRoutes);
app.use('/profiles',profileRoutes);





app.listen(3000,()=>{
    console.log("Server started")
})
