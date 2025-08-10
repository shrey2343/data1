import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Class = sequelize.define('Class', {
  name: { type: DataTypes.STRING, allowNull: false },
  subject: { type: DataTypes.STRING, allowNull: false }
},
{
  timestamps: false
});

export default Class;
