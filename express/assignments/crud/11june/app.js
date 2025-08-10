import express from 'express';
import mysql from 'mysql2';
import db from './db.js'; 
import employeesRoute from './routes/employees.js'

const app = express();


app.use(express.json());

app.use('/employees', employeesRoute)

app.listen(4000, () => {
    console.log('Server started ');
});

