import express from 'express';
import db from './db.js'; 


const app = express();
app.use(express.urlencoded({ extended: false }));
app.set('view engine', 'ejs');


app.get('/', (req, res) => {
    const search = req.query.search || '';
    const sort = req.query.sort || 'id';
    const order = req.query.order || 'asc';

    let str = 'SELECT * FROM employees';
    let values = [];

    if (search) {
        str += ' WHERE name LIKE ? OR email LIKE ?';
        values = [`%${search}%`, `%${search}%`];
    }

    const validSortFields = ['id', 'name', 'email', 'position', 'salary'];
    const validOrders = ['asc', 'desc'];

    const sortBy = validSortFields.includes(sort) ? sort : 'id';
    const sortOrder = validOrders.includes(order) ? order : 'asc';

    str += ` ORDER BY ${sortBy} ${sortOrder}`;

    db.query(str, values, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.render('index', { result, search, sort, order });
        }
    });
});

app.get('/giveadd', (req, res) => {
    res.render('add');
});

app.post('/add', (req, res) => {
    const { name, email, position, salary } = req.body;
    const str = 'INSERT INTO employees (name, email, position, salary) VALUES (?, ?, ?, ?)';
    db.query(str, [name, email, position, salary], (err) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.redirect('/');
        }
    });
});

app.get('/giveedit/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM employees WHERE id = ?', [id], (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.render('edit', { user: result[0] });
        }
    });
});

app.post('/edit/:id', (req, res) => {
    const id = req.params.id;
    const { name, email, position, salary } = req.body;
    db.query('UPDATE employees SET name=?, email=?, position=?, salary=? WHERE id=?',
        [name, email, position, salary, id], (err) => {
            if (err) {
                res.status(500).send(err);
            } else {
                res.redirect('/');
            }
        });
});

app.get('/delete/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM employees WHERE id = ?', [id], (err) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.redirect('/');
        }
    });
});

app.listen(9000, () => {
    console.log('Server started');
});
