import express from 'express';
import sequelize from './db.js';
import classRoutesRoutes from './routes/classRoutes.js';
import teacherRoutesRoutes from './routes/teacherRoutes.js';
import Class from './models/class.js';
import Teacher from './models/teacher.js';

const app = express();
app.use(express.json());

Class.hasMany(Teacher, { foreignKey: 'classId', onDelete: 'CASCADE' });
Teacher.belongsTo(Class, { foreignKey: 'classId', onDelete: 'CASCADE' });

app.use('/classes', classRoutesRoutes);
app.use('/teachers', teacherRoutesRoutes);

sequelize.sync({ force: false}).then(() => {
  console.log('Database synced');
  app.listen(3000, () => console.log('server started'));
});
