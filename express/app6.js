import express from 'express';
import userRoute from './routes/user.js'


const app = express();
app.use(express.json());

app.use('/user',userRoute)

app.listen(7000, () => {
    console.log('Server started ');
});
