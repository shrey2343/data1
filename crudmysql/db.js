import mysql from 'mysql2';

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Shrey@2343',
  database: 'test'
});
db.connect((err) => {
  if (err) 
    throw err;
  
  console.log('Connected to mysql database');
});

export default db;