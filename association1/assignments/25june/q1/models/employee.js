import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Employee = sequelize.define('Employee', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  designation: {
    type: DataTypes.STRING,
    allowNull: false
  },
  joiningDate: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, {
  timestamps: false
});

export default Employee;
