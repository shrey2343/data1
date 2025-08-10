import {Sequelize} from 'sequelize';
const sequelize = new Sequelize ('association','root','Shrey@2343',{
    host : 'localhost',
    dialect :'mysql'
});

export default sequelize ;