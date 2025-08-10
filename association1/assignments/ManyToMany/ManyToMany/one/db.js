import { Sequelize } from "sequelize";
const sequelize=new Sequelize('test1','root','Shreya@2343',{
    host:'localhost',
    dialect:'mysql'
})
export default sequelize;