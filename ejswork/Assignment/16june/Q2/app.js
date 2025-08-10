import express from 'express';
import db from './db.js';



const app = express();




app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  const search = req.query.search || '';
  const sort = req.query.sort || 'id';     
  const order = req.query.order || 'asc';  

  let query = 'SELECT * FROM students';
  let values = [];

  if (search) {
    query += ' WHERE name LIKE ? OR email LIKE ?';
    values = [`%${search}%`, `%${search}%`];
  }

  const validSortFields = ['id', 'name', 'email', 'age'];
  const validOrder = ['asc', 'desc'];

  const sortBy = validSortFields.includes(sort) ? sort : 'id';
  const sortOrder = validOrder.includes(order) ? order : 'asc';

  query += ` ORDER BY ${sortBy} ${sortOrder}`;

  db.query(query, values, (err, result) => {
    if (err) return res.status(500).send('Database error: ' + err);
    res.render('index', {
      students: result,
      search,
      sort,
      order
    });
  });
});



app.get('/add', (req, res) => {
  res.render('form', {
    student: {},
    action: '/add',
    method: 'POST'
  });
});


app.post('/add', (req, res) => {
  db.query('INSERT INTO students SET ?', req.body, (err) => {
    if (err) return res.status(500).send('Insert error: ' + err);
    res.redirect('/');
  });
});


app.get('/edit/:id', (req, res) => {
  db.query('SELECT * FROM students WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).send('Fetch error: ' + err);
    if (result.length === 0) return res.status(404).send('Student not found');
    res.render('form', {
      student: result[0],
      action: `/edit/${req.params.id}`,
      method: 'POST'
    });
  });
});


app.post('/edit/:id', (req, res) => {
  db.query('UPDATE students SET ? WHERE id = ?', [req.body, req.params.id], (err) => {
    if (err) return res.status(500).send('Update error: ' + err);
    res.redirect('/');
  });
});


app.get('/view/:id', (req, res) => {
  db.query('SELECT * FROM students WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).send('Fetch error: ' + err);
    if (result.length === 0) return res.status(404).send('Student not found');
    res.render('view', { student: result[0] });
  });
});


app.post('/delete/:id', (req, res) => {
  db.query('DELETE FROM students WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).send('Delete error: ' + err);
    res.redirect('/');
  });
});


app.listen(9000, () => {
  console.log('Server started ');
});
