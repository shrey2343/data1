import { DataTypes } from "sequelize";
import sequelize from "../db.js";
const product = sequelize.define("product", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
    price: {
        type: DataTypes.DOUBLE,
        allowNull: false
 },
    department: {
        type: DataTypes.STRING,
        allowNull: false
    }
      },{
        tableName:'productdeatils',
        timestamps:false
      }
    )
      export default product;