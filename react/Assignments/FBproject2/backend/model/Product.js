import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Product2 = sequelize.define("Product2", {
    name:DataTypes.STRING,
    category:DataTypes.STRING,
    price:DataTypes.INTEGER,
    quantity:DataTypes.INTEGER,
},
{
    timestamps:false
}
)

export default Product2;