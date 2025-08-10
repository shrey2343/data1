import express from 'express'
import mongoose from 'mongoose'

import studentRoute from './routes/StudentRoutes.js'
import profileRoute from './routes/ProfileRoutes.js'
import departRoute from './routes/DepartmentRoutes.js'
import courseRoute from './routes/CourseRoutes.js'

const app=express()
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/practice').then(()=>{
    console.log("db connected");
}).catch(()=>{
    console.log('Not connected');
})

app.use('/student',studentRoute)
app.use('/profile',profileRoute)
app.use('/department',departRoute)
app.use('/course',courseRoute)

app.listen(3000,()=>{
    console.log("server connected on port 3000");
})