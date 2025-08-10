import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Teacher = sequelize.define('Teacher', {
  name: { type: DataTypes.STRING, allowNull: false },
  schedule: { type: DataTypes.STRING, allowNull: false }
},
{
  timestamps: false
});

export default Teacher;
