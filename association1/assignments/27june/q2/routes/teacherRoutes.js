import express from 'express';
import { Op } from 'sequelize';
import { Teacher, Class } from '../models/index.js';

const router = express.Router();


router.post('/', async (req, res) => {
  const t = await Teacher.create(req.body);
  res.json(t);
});


router.post('/:id/classes', async (req, res) => {
  const teacher = await Teacher.findByPk(req.params.id);
  if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
  const newClass = await Class.create({ ...req.body, teacherId: teacher.id });
  res.json(newClass);
});


router.get('/', async (req, res) => {
  const all = await Teacher.findAll();
  res.json(all);
});


router.get('/:id', async (req, res) => {
  const t = await Teacher.findByPk(req.params.id);
  if (!t) return res.status(404).json({ message: 'Not found' });
  res.json(t);
});


router.put('/:id', async (req, res) => {
  const t = await Teacher.findByPk(req.params.id);
  if (!t) return res.status(404).json({ message: 'Not found' });
  await t.update(req.body);
  res.json(t);
});


router.delete('/:id', async (req, res) => {
  const t = await Teacher.findByPk(req.params.id);
  if (!t) return res.status(404).json({ message: 'Not found' });
  await t.destroy();
  res.json({ message: 'Deleted' });
});


router.get('/:id/classes', async (req, res) => {
  const classes = await Class.findAll({ where: { teacherId: req.params.id } });
  res.json(classes);
});


router.get('/search', async (req, res) => {
  const { name } = req.query;
  const results = await Teacher.findAll({ where: { name: { [Op.like]: `%${name}%` } } });
  res.json(results);
});

router.get('/search/subject', async (req, res) => {
  const { subject } = req.query;
  const results = await Teacher.findAll({ where: { subject: { [Op.like]: `%${subject}%` } } });
  res.json(results);
});

router.get('/search/multi', async (req, res) => {
  const { text } = req.query;
  const results = await Teacher.findAll({
    where: {
      [Op.or]: [
        { name: { [Op.like]: `%${text}%` } },
        { subject: { [Op.like]: `%${text}%` } },
      ],
    },
  });
  res.json(results);
});

router.get('/search/starts', async (req, res) => {
  const { prefix } = req.query;
  const results = await Teacher.findAll({ where: { name: { [Op.startsWith]: prefix } } });
  res.json(results);
});

router.get('/search/ends', async (req, res) => {
  const { suffix } = req.query;
  const results = await Teacher.findAll({ where: { name: { [Op.endsWith]: suffix } } });
  res.json(results);
});

export default router;
