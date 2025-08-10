import express from 'express';
import mysql from 'mysql2';
import db from './db.js'; 
const app = express();



app.use(express.json());

app.get('/courses', (req, res) => {
    db.query('SELECT * FROM courses', (err, result) => {
        if (err) {
             res.status(500).send(err);
        }
        else{
        res.json(result);
        }
    });
  
});
app.post('/addcourse', (req, res) => {
    const { name, duration, fee } = req.body;
    const str = 'INSERT INTO courses (name, duration, fee) VALUES (?, ?, ?)';

    db.query(str, [name, duration, fee], (err, data) => {
        if (err) {
            res.status(500).send("some error is there");
        } else {
            res.send("data added successfully");
        }
    });
});

    app.get('/courses/:id', (req, res) => {
    const id = req.params.id;
const str='SELECT * FROM courses WHERE id = ?';
db.query(str, [id], (err, result) => {
    if (err) {
        res.status(500).send("some problem is there");
    }
    else if (result.length === 0) {
        res.status(404).send("Course not found");
    }
    else{
        res.json(result[0]);
    }   
});
    });
app.put('/updatecourses/:id', (req, res) => {
    const id = req.params.id;
    const { name, duration, fee } = req.body;
    const str = 'UPDATE courses SET name = ?, duration = ?, fee = ? WHERE id = ?';
    db.query(str, [name, duration, fee, id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        } else {
            res.send("course updated successfully");
        }
    });
});
app.delete('/remove/:id', (req, res) => {
    const id = req.params.id;
    const str = 'DELETE FROM courses WHERE id = ?';
    db.query(str, [id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        }
        else if (result.affectedRows === 0) {
            res.status(404).send("Course not found");
        }
        else {
            res.send("Course deleted successfully");
        }
    });
});

app.patch ('/updatefee/:id', (req, res) => {
    const id = req.params.id;
    const { fee } = req.body;
    const str = 'UPDATE courses SET fee = ? WHERE id = ?';
    db.query(str, [fee, id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        }
        else if (result.affectedRows === 0) {
            res.status(404).send("Course not found");
        }
        else {
            res.send("Course fee updated successfully");
        }
    });
});


app.listen(4000, () => {
    console.log('Server started ');
});