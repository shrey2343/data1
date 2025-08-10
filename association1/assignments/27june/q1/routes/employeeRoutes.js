import express from 'express';
import Employee from '../models/employee.js';
import Department from '../models/department.js';
import { Op } from 'sequelize';

const router = express.Router();


router.get('/getallemployees', async (req, res) => {
  const emps = await Employee.findAll({ include: Department });
  res.json(emps);
});


router.get('/getemployee/:id', async (req, res) => {
  const emp = await Employee.findByPk(req.params.id, { include: Department });
  emp ? res.json(emp) : res.status(404).json({ error: 'Not found' });
});


router.put('/updateemployee/:id', async (req, res) => {
  await Employee.update(req.body, { where: { id: req.params.id } });
  res.json({ message: 'Employee updated' });
});


router.delete('/deleteemployee/:id', async (req, res) => {
  await Employee.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Employee deleted' });
});


router.put('/:id/department/:deptId', async (req, res) => {
  await Employee.update({ departmentId: req.params.deptId }, { where: { id: req.params.id } });
  res.json({ message: 'Reassigned' });
});


router.get('/searchempbyname', async (req, res) => {
  const { name } = req.query;
  const emps = await Employee.findAll({ where: { name: { [Op.like]: `%${name}%` } } });
  res.json(emps);
});


router.get('/searchemp/position', async (req, res) => {
  const { title } = req.query;
  const emps = await Employee.findAll({ where: { position: { [Op.like]: `%${title}%` } } });
  res.json(emps);
});


router.get('/search/multi', async (req, res) => {
  const { text } = req.query;
  const emps = await Employee.findAll({
    where: {
      [Op.or]: [
        { name: { [Op.like]: `%${text}%` } },
        { email: { [Op.like]: `%${text}%` } }
      ]
    }
  });
  res.json(emps);
});


router.get('/searchemp/starts', async (req, res) => {
  const { prefix } = req.query;
  const emps = await Employee.findAll({ where: { name: { [Op.startsWith]: prefix } } });
  res.json(emps);
});


router.get('/searchemp/ends', async (req, res) => {
  const { suffix } = req.query;
  const emps = await Employee.findAll({ where: { name: { [Op.endsWith]: suffix } } });
  res.json(emps);
});

export default router;
