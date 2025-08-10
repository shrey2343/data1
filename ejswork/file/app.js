import express from 'express';
import db from './db.js'; 

const app = express();
app.use(express.urlencoded({ extended: false }));
app.set('view engine', 'ejs');


app.get('/', (req, res) => {
    const search = req.query.search || '';
    const sort = req.query.sort || 'id';
    const order = req.query.order || 'asc';

    const validSortFields = ['id', 'name', 'email'];
    const validOrderValues = ['asc', 'desc'];

    const sortField = validSortFields.includes(sort) ? sort : 'id';
    const sortOrder = validOrderValues.includes(order) ? order : 'asc';

    let query = `SELECT * FROM users`;
    const values = [];

    if (search) {
        query += ` WHERE name LIKE ? OR email LIKE ?`;
        values.push(`%${search}%`, `%${search}%`);
    }

    query += ` ORDER BY ${sortField} ${sortOrder}`;

    db.query(query, values, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.render('index', { result, search, sort: sortField, order: sortOrder });
        }
    });
});


app.get('/giveadd', (req, res) => {
    res.render('add');
});


app.post('/add', (req, res) => {
    const { name, email } = req.body;
    const query = `INSERT INTO users (name, email) VALUES (?, ?)`;
    db.query(query, [name, email], (err) => {
        if (err) return res.status(500).send(err);
        res.redirect('/');
    });
});

app.get('/giveedit/:id', (req, res) => {
    const id = req.params.id;
    db.query(`SELECT * FROM users WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.render('edit', { user: result[0] });
    });
});

app.post('/edit/:id', (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;
    db.query(`UPDATE users SET name = ?, email = ? WHERE id = ?`, [name, email, id], (err) => {
        if (err) return res.status(500).send(err);
        res.redirect('/');
    });
});

// GET Delete user
app.get('/delete/:id', (req, res) => {
    const id = req.params.id;
    db.query(`DELETE FROM users WHERE id = ?`, [id], (err) => {
        if (err) return res.status(500).send(err);
        res.redirect('/');
    });
});

app.listen(3000, () => {
    console.log('Server started');
});
