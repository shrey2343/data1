import express from 'express';
import Department from '../models/department.js';
import Employee from '../models/employee.js';
import { Op } from 'sequelize';

const router = express.Router();


router.post('/adddepartment', async (req, res) => {
  const dept = await Department.create(req.body);
  res.status(201).json(dept);
});

router.post('/:id/employees', async (req, res) => {
  const department = await Department.findByPk(req.params.id);
  if (!department) return res.status(404).json({ error: 'Dept not found' });
  const emp = await Employee.create({ ...req.body, departmentId: req.params.id });
  res.status(201).json(emp);
});


router.get('/getalldepartment', async (req, res) => {
  const depts = await Department.findAll();
  res.json(depts);
});


router.get('/getdepartment/:id', async (req, res) => {
  const dept = await Department.findByPk(req.params.id);
  dept ? res.json(dept) : res.status(404).json({ error: 'Not found' });
});


router.put('/updatedepartment/:id', async (req, res) => {
  await Department.update(req.body, { where: { id: req.params.id } });
  res.json({ message: 'Updated' });
});


router.delete('/deletedepartment/:id', async (req, res) => {
  await Department.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Deleted' });
});


router.get('/:id/employees', async (req, res) => {
  const emps = await Employee.findAll({
    where: { departmentId: req.params.id },
    include: Department
  });
  res.json(emps);
});


router.get('/searchdepartment/location', async (req, res) => {
  const { location } = req.query;
  const depts = await Department.findAll({ where: { location: { [Op.like]: `%${location}%` } } });
  res.json(depts);
});

export default router;
