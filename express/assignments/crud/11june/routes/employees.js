import express ,{ Router } from "express";
import db from '../db.js'; 
import mysql from 'mysql2';

const app = express();
const router = Router();
router.get('/employees', (req, res) => {
    db.query('SELECT * FROM employees', (err, result) => {
        if (err) {
             res.status(500).send(err);
        }
        else{
        res.json(result);
        }
    });
  
});
router.post('/addemployee', (req, res) => {
    const { name, email, department, salary } = req.body;
    const str = 'INSERT INTO employees (name, email, department, salary) VALUES (?, ?, ?, ?)';
    
    db.query(str, [name, email, department, salary], (err, data) => {
        if (err) {
            res.status(500).send("some error is there");
        } else {
            res.send("data added successfully");
        }
    });
});

    router.get('/employees/:id', (req, res) => {
    const id = req.params.id;
const str='SELECT * FROM employees WHERE id = ?';
db.query(str, [id], (err, result) => {
    if (err) {
        res.status(500).send("some problem is there");
    }
    else if (result.length === 0) {
        res.status(404).send("Employee not found");
    }
    else{
        res.json(result[0]);
    }   
});
    });
router.put('/updateemployees/:id', (req, res) => {
    const id = req.params.id;
    const { name, email, department, salary } = req.body;
    const str = 'UPDATE employees SET name = ?, email = ?, salary = ?, department = ? WHERE id = ?';
    db.query(str, [name, email, salary, department, id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        } else {
            res.send("employee updated successfully");
        }
    });
});
router.delete('/remove/:id', (req, res) => {
    const id = req.params.id;
    const str = 'DELETE FROM employees WHERE id = ?';
    db.query(str, [id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        }
        else if (result.affectedRows === 0) {
            res.status(404).send("Employee not found");
        }
        else {
            res.send("Employee deleted successfully");
        }
    });
});

router.patch ('/updatesalary/:id', (req, res) => {
    const id = req.params.id;
    const { salary } = req.body;
    const str = 'UPDATE employees SET salary = ? WHERE id = ?';
    db.query(str, [salary, id], (err, result) => {
        if (err) {
            res.status(500).send("error agya");
        }
        else if (result.affectedRows === 0) {
            res.status(404).send("Employee not found");
        }
        else {
            res.send("Employee salary updated successfully");
        }
    });
});
app.get('/employees/search', (req, res) => {
    const name = req.query.name;

    if (!name) {
        return res.status(400).send('Not found');
    }

    const query = 'SELECT * FROM employees WHERE name LIKE = ?';
    db.query(query, [`%${name}%`], (err, results) => {
        if (err) {
            console.error('Error occured', err);
            return res.status(500).send('Server error');
        }

        res.json(results);
    });
});

export default router;