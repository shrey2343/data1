import { Sequelize } from "sequelize";

const sequelize = new Sequelize("fullstack","root", "Shrey@2343", {
    host:"localhost",
    dialect:"mysql"
});

export default sequelize;

