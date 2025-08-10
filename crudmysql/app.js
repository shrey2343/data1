import express from 'express';
import mysql from 'mysql2';
import db from './db.js'; 
const app = express();


app.use(express.json());

app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, result) => {
        if (err) {
             res.status(500).send(err);
        }
        else{
        res.json(result);
        }
    });
  
});
app.post('/adduser', (req, res) => {
    const { name, email } = req.body;
    const str='INSERT INTO users (name, email) VALUES (?, ?)';
    db.query(str,[name,email],(err,data)=> {
        if (err) {
            res.status(500).send("some error is there");
        }
        else{
            res.send("data added succesfully");
        }
        });
    });
    
                 
    app.get('/users/:id', (req, res) => {
    const id = req.params.id;
const str='SELECT * FROM users WHERE id = ?';
db.query(str, [id], (err, result) => {
    if (err) {
        res.status(500).send("some problem is there");
    }
    else if (result.length === 0) {
        res.status(404).send("User not found");
    }
    else{
        res.json(result[0]);
    }   
});
    });
app.put('/updateuser/:id', (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;
    const str = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
    db.query(str, [name, email, id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        }
        
        else {
            res.send("User updated successfully");
        }
    });
});
app.delete('/remove/:id', (req, res) => {
    const id = req.params.id;
    const str = 'DELETE FROM users WHERE id = ?';
    db.query(str, [id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        }
        else if (result.affectedRows === 0) {
            res.status(404).send("User not found");
        }
        else {
            res.send("User deleted successfully");
        }
    });
});



    app.listen(3000, () => {
    console.log('Server is running on port 3000');
}
);