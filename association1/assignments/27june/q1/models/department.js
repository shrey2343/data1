import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Department = sequelize.define('Department', {
  name: { type: DataTypes.STRING, allowNull: false },
  location: { type: DataTypes.STRING, allowNull: false }
},
{
  timestamps: false
});

export default Department;
