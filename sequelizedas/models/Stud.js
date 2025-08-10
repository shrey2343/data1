import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Stud = sequelize.define("Stud", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false
  },
  mobileno: {
    type: DataTypes.STRING,   
    allowNull: false,
    unique: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true ,
      msg: 'Enter valid email address'
      
    }
  }
}, {
  tableName: 'Stud',
  timestamps: false
});

export default Stud;
