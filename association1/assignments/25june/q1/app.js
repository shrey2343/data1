import express from 'express';
import sequelize from './db.js';
import Employee from './models/employee.js';
import IDcard from './models/idcard.js';

const app = express();
app.use(express.json());


Employee.hasOne(IDcard, { foreignKey: 'eid', onDelete: 'CASCADE' });
IDcard.belongsTo(Employee, { foreignKey: 'eid', onDelete: 'CASCADE' });

sequelize.sync({ force: false }).then(() => {
  console.log("Database Synced");
});


app.post('/create', async (req, res) => {
  console.log("Chal gaya", req.body);
  const { name, email, designation, joiningDate, IDcard: idcardData } = req.body;

  try {
    const newEmployee = await Employee.create({
      name,
      email,
      designation,
      joiningDate,
      IDcard: idcardData
    }, {
      include: [IDcard]
    });

    res.status(201).json({ employee: newEmployee });
  } catch (err) {
    
    res.status(500).send("error");
  }
});


app.get("/employee/:id", async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id, {
      include: IDcard
    });

    if (!employee) {
      return res.status(404).send("Employee not found");
    }

    res.json(employee);
  } catch (err) {
    
    res.status(500).send("Error is there");
  }
});


app.put("/employee/:id", async (req, res) => {
  const { name, email, designation, joiningDate, IDcard: idcardData } = req.body;

  try {
    const employee = await Employee.findByPk(req.params.id, {
      include: IDcard
    });

    if (!employee) {
      return res.status(404).send("Employee not found");
    }

    if (name) {
        employee.name = name;
    }
    if (email){
         employee.email = email;
    }
    if (designation){
         employee.designation = designation;
    }
    if (joiningDate){
         employee.joiningDate = joiningDate;
    }
    await employee.save();

    if (idcardData && employee.IDcard) {
      if (idcardData.number) {
        employee.IDcard.number = idcardData.number;
      }
      if (idcardData.issueDate){
         employee.IDcard.issueDate = idcardData.issueDate;
      }
      if (idcardData.expiryDate){
         employee.IDcard.expiryDate = idcardData.expiryDate;
      }
      await employee.IDcard.save();
    }

    res.json("Employee and ID card updated");
  } catch (err) {
    
    res.status(500).send("Error is there");
  }
});


app.delete("/employee/:id", async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id, {
      include: IDcard
    });

    if (!employee) {
      return res.status(404).send("Employee not found");
    }

    await employee.destroy();
    res.send("Employee deleted");
  } catch (err) {

    res.status(500).send("Error is there");
  }
});

app.listen(3000, () => {
  console.log("Server started ");
});
