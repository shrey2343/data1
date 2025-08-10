import express from 'express';
import mysql from 'mysql2';
import bcrypt from 'bcrypt';
import db from './db.js'; 

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// ROUTES

// Home page
app.get('/', (req, res) => {
  res.render('index');
});

// Student login page
app.get('/studentlogin', (req, res) => {
  res.render('studentlogin');
});

// Admin login page
app.get('/adminlogin', (req, res) => {
  res.render('adminlogin');
});

// Signup page
app.get('/signup', (req, res) => {
  res.render('signup');
});

// Pay fee page
app.get('/payFee', (req, res) => {
  res.render('payFee', { student: null });
});

// Update profile page
app.get('/updateProfile/:id', (req, res) => {
  const studentId = req.params.id;
  const query = 'SELECT id, name, email, age, dob, gender FROM students WHERE id = ?';
  db.query(query, [studentId], (err, results) => {
    if (err) {
      console.error('Profile fetch error:', err);
      return res.status(500).send('Server error');
    }
    if (results.length === 0) {
      return res.status(404).send('Student not found');
    }
    const student = results[0];
    res.render('updateProfile', { student });
  });
});

// Admin dashboard (show all students)
app.get('/adminDashboard',(req,res)=>{

    const search = req.query.search || '';
    const sortField = req.query.sortField || 'id';
    const sortOrder = req.query.sortOrder === 'desc'  ? 'DESC' : 'ASC';

    let str = "select * from students";
    let values = [];

    if(search){

        str = str + " where name like ? or email like ?";
        values = [`%${search}%`,`%${search}%`];
    }

    str = str + ` order by ${sortField} ${sortOrder}`;

    db.query(str,values,(err,result)=>{

        if(err){

            res.status(500).send(err)
        } else{

            res.render('adminDashboard', {result,search,sortField,sortOrder});
        }
    })
})

// Student login handler
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM students WHERE email = ?';
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).send('Server error');
    if (results.length === 0) return res.status(401).send('Invalid email or password');
    
    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (match) {
      res.render('studentInterface', { student: user });
    } else {
      res.status(401).send('Invalid email or password');
    }
  });
});

// Admin login handler
app.post('/adminlogin', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM admins WHERE email = ?';
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).send('Server error');
    if (results.length === 0) return res.status(401).send('Invalid admin credentials');

    const admin = results[0];
    const match = await bcrypt.compare(password, admin.password);
    if (match) {
      res.redirect('/adminDashboard');
    } else {
      res.status(401).send('Invalid admin credentials');
    }
  });
});

// Student signup
app.post('/signup', async (req, res) => {
  const { name, email, course, age, dob, gender, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const query = 'INSERT INTO students (name, email, course, age, dob, gender, password) VALUES (?, ?, ?, ?, ?, ?, ?)';
  db.query(query, [name, email, course, age, dob, gender, hashedPassword], (err) => {
    if (err) return res.status(500).send('Error signing up');
    res.redirect('/studentlogin');
  });
});

// Admin signup
app.post('/adminsignup', async (req, res) => {
  const { email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const query = 'INSERT INTO admins (email, password) VALUES (?, ?)';
  db.query(query, [email, hashedPassword], (err) => {
    if (err) return res.status(500).send('Error signing up');
    res.redirect('/adminlogin');
  });
});

// Pay fee handler
app.post('/payFee', (req, res) => {
  const { student_id } = req.body;
  const query = 'SELECT id, name, total_fee, remaining_fee FROM students WHERE id = ?';
  db.query(query, [student_id], (err, results) => {
    if (err) return res.status(500).send('Server error');
    if (results.length === 0) return res.status(404).send('No student found with this ID');
    
    const student = results[0];
    res.render('payFee', { student });
  });
});

// Update profile handler
app.post('/updateProfile/:id', (req, res) => {
  const studentId = req.params.id;
  const { name, email, age, dob, gender } = req.body;

  const query = `
    UPDATE students 
    SET name = ?, email = ?, age = ?, dob = ?, gender = ?
    WHERE id = ?
  `;

  db.query(query, [name, email, age, dob, gender, studentId], (err) => {
    if (err) return res.status(500).send('Server error');
    res.send('Profile updated successfully!');
  });
});

app.get('/editStudent/:id', (req, res) => {
  const studentId = req.params.id;
  const query = 'SELECT * FROM students WHERE id = ?';
  db.query(query, [studentId], (err, results) => {
    if (err) {
      console.error('Fetch error:', err);
      return res.status(500).send('Server error');
    }
    if (results.length === 0) {
      return res.status(404).send('Student not found');
    }
    const student = results[0];
    res.render('editStudent', { student });
  });
});

// Handle admin edit submission
app.post('/editStudent/:id', (req, res) => {
  const studentId = req.params.id;
  const {
    name, email, course, age, dob, gender, status, attendance,
    marks, total_fee, remaining_fee
  } = req.body;

  const query = `
    UPDATE students SET
    name = ?, email = ?, course = ?, age = ?, dob = ?, gender = ?,
    status = ?, attendance = ?, marks = ?, total_fee = ?, remaining_fee = ?
    WHERE id = ?
  `;

  db.query(query, [
    name, email, course, age, dob, gender,
    status, attendance, marks, total_fee, remaining_fee, studentId
  ], (err) => {
    if (err) {
      console.error('Update error:', err);
      return res.status(500).send('Server error');
    }
    res.redirect('/adminDashboard');
  });
});
app.post('/delete/:id', (req, res) => {
  const studentId = req.params.id;

  db.query('DELETE FROM students WHERE id = ?', [studentId], (err, result) => {
    if (err) {
      console.error('Delete error:', err);
      return res.status(500).send('Server error');
    }
    console.log(`Deleted student with ID: ${studentId}`);
    res.redirect('/adminDashboard');
  });
});

app.listen(3000, () => {
  console.log('Server started');
});
