import { DataTypes } from 'sequelize';
import sequelize from '../db.js';
import Department from './department.js';

const Employee = sequelize.define('Employee', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  position: { type: DataTypes.STRING, allowNull: false },
  departmentId: { type: DataTypes.INTEGER, allowNull: false }
},
{
  timestamps: false
});



export default Employee;
