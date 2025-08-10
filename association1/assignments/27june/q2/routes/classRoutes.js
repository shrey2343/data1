import express from 'express';
import { Op } from 'sequelize';
import { Class, Teacher } from '../models/index.js';
import sequelize from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const classes = await Class.findAll({ include: Teacher });
  res.json(classes);
});


router.get('/:id', async (req, res) => {
  const cls = await Class.findByPk(req.params.id, { include: Teacher });
  if (!cls) return res.status(404).json({ message: 'Not found' });
  res.json(cls);
});


router.put('/:id', async (req, res) => {
  const cls = await Class.findByPk(req.params.id);
  if (!cls) return res.status(404).json({ message: 'Not found' });
  await cls.update(req.body);
  res.json(cls);
});


router.delete('/:id', async (req, res) => {
  const cls = await Class.findByPk(req.params.id);
  if (!cls) return res.status(404).json({ message: 'Not found' });
  await cls.destroy();
  res.json({ message: 'Deleted' });
});


router.put('/:id/teacher/:teacherId', async (req, res) => {
  const cls = await Class.findByPk(req.params.id);
  if (!cls) return res.status(404).json({ message: 'Class not found' });
  const teacher = await Teacher.findByPk(req.params.teacherId);
  if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
  await cls.update({ teacherId: teacher.id });
  res.json(cls);
});


router.get('/search/name', async (req, res) => {
  const results = await Class.findAll({ where: { name: { [Op.like]: `%${req.query.name}%` } } });
  res.json(results);
});


router.get('/search/schedule', async (req, res) => {
  const results = await Class.findAll({ where: { schedule: { [Op.like]: `%${req.query.schedule}%` } } });
  res.json(results);
});

router.get('/search/teacher', async (req, res) => {
  const results = await Class.findAll({
    include: {
      model: Teacher,
      where: { name: { [Op.like]: `%${req.query.name}%` } },
    },
  });
  res.json(results);
});

export default router;
