import express from 'express';
import sequelize from './db.js';
import departmentRoutes from './routes/departmentRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';
import Department from './models/department.js';
import Employee from './models/employee.js';

const app = express();
app.use(express.json());

Department.hasMany(Employee, { foreignKey: 'departmentId', onDelete: 'CASCADE' });
Employee.belongsTo(Department, { foreignKey: 'departmentId', onDelete: 'CASCADE' });

app.use('/departments', departmentRoutes);
app.use('/employees', employeeRoutes);

sequelize.sync({ force: false}).then(() => {
  console.log('Database synced');
  app.listen(3000, () => console.log('server started'));
});
