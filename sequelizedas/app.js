import express from 'express';
import sequelize from './db.js';
import Stud from './models/Stud.js';

const app = express();
app.use(express.json());


sequelize.authenticate()
  .then(() => {
    console.log('Connected with database.');
  })
  .catch(err => {
    console.error('Not connected:', err);
  });


sequelize.sync()
  .then(() => {
    console.log('Database synced');
  })
  .catch(err => {
    console.error('Error syncing database:', err);
  });

app.get('/', (req, res) => {
  res.send('Welcome in the world of Sequelize');
});


app.post('/addstud', async (req, res) => {
  try {
    const stud = await Stud.create(req.body);
    res.status(201).json({message : 'Student added successfully'} );
  } catch (err) {
    res.status(400).json({
      error : 'Error creating student'
    });
  }
});


app.get('/stud', async (req, res) => {
  try {
    const studs = await Stud.findAll();
    res.json(studs);
  } catch (err) {
    res.status(500).json({ error: 'Error getting students' });
  }
});


app.get('/stud/:id', async (req, res) => {
  try {
    const stud = await Stud.findByPk(req.params.id);
    if (stud) {
      res.json(stud);
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Error getting student' });
  }
});


app.put('/stud/:id', async (req, res) => {
  try {
    const stud = await Stud.findByPk(req.params.id);
    if (stud) {
      await stud.update(req.body);
      res.json({ message: 'Student updated successfully', student: stud });
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } catch (err) {
    res.status(400).json({
      error: err.errors && err.errors.length ? err.errors[0].message : 'Error updating student'
    });
  }
});


app.delete('/stud/:id', async (req, res) => {
  try {
    const stud = await Stud.findByPk(req.params.id);
    if (stud) {
      await stud.destroy();
      res.json({ message: 'Student deleted' });
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Error deleting student' });
  }
});


app.listen(3000, () => {
  console.log('Server started on port 3000');
});
