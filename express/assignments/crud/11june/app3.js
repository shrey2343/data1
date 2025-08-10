import express from 'express';
import mysql from 'mysql2';
import db from './db.js'; 
const app = express();



app.use(express.json());

app.get('/students', (req, res) => {
    db.query('SELECT * FROM student', (err, result) => {
        if (err) {
             res.status(500).send(err);
        }
        else{
        res.json(result);
        }
    });
  
});
app.post('/addstudent', (req, res) => {
    const { name, email, phone } = req.body;
    const str = 'INSERT INTO student (name,email, phone) VALUES (?, ?, ?)';

    db.query(str, [name, email, phone], (err, data) => {
        if (err) {
            res.status(500).send("some error is there");
        } else {
            res.send("data added successfully");
        }
    });
});

    app.get('/students/:id', (req, res) => {
    const id = req.params.id;
const str='SELECT * FROM student WHERE id = ?';
db.query(str, [id], (err, result) => {
    if (err) {
        res.status(500).send("some problem is there");
    }
    else if (result.length === 0) {
        res.status(404).send("Student not found");
    }
    else{
        res.json(result[0]);
    }   
});
    });
app.put('/updatestudents/:id', (req, res) => {
    const id = req.params.id;
    const { name, email, phone } = req.body;
    const str = 'UPDATE student SET name = ?, email = ?, phone = ? WHERE id = ?';
    db.query(str, [name, email, phone, id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        } else {
            res.send("student updated successfully");
        }
    });
});
app.delete('/remove/:id', (req, res) => {
    const id = req.params.id;
    const str = 'DELETE FROM student WHERE id = ?';
    db.query(str, [id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        }
        else if (result.affectedRows === 0) {
            res.status(404).send("Student not found");
        }
        else {
            res.send("Student deleted successfully");
        }
    });
});

app.patch ('/updatephone/:id', (req, res) => {
    const id = req.params.id;
    const { phone } = req.body;
    const str = 'UPDATE student SET phone = ? WHERE id = ?';
    db.query(str, [phone, id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        }
        else if (result.affectedRows === 0) {
            res.status(404).send("Student not found");
        }
        else {
            res.send("Student phone number updated successfully");
        }
    });
});


app.listen(4000, () => {
    console.log('Server started ');
});