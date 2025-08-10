import express from 'express';
import mongoose from 'mongoose';
import Employee from './models/employee.js';
import Idcard from './models/idcard.js';  

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/massociation').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});

app.post('/employees', async (req, res) => {
  try {
    const employee = new Employee(req.body);
    const employee1 = await employee.save();
    res.json(employee1);
  } catch (err) {
    res.status(500).send("Error is there");
  }
});
app.post('/idcards', async (req, res) => {
  try {
    const idcard = new Idcard(req.body);
    const idcard1 = await idcard.save();
    res.json(idcard1);
  } catch (err) {
    res.status(500).send("Error is there");
  }
}); 
app.get('/employees', async (req, res) => {
  try { 
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).send("Error is there");
  }
});
app.get('/idcards', async (req, res) => {
  try {
    const idcards = await Idcard.find();
    res.json(idcards);
  } catch (err) {
    res.status(500).send("Error is there");
  }
});

app.get("/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    res.json(employee);
  } catch (err) {
    
    res.status(500).send("Error is there");
  }
});
app.get("/idcards/:eid", async (req, res) => {
  try {
    const idcard = await Idcard.findById(req.params.eid);
    res.json(idcard);
  } catch (err) {
    res.status(500).send("Error is there");
  }
});

app.put("/employees/:id", async (req, res) => {
  const employee = new Employee(req.body);

  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id,req.body,{new: true});

    if (!employee) {
      return res.status(404).send("Employee not found");
    }
    
    res.json(employee);
  } catch (err) {
    
    res.status(500).send("Error is there");
  }
});

app.delete("/idcards/:id", async (req, res) => {
  try {
    const idcard = await Idcard.findByIdAndDelete(req.params.id);
    if (!idcard) {
      return res.status(404).send("ID Card not found");
    }
    res.send("ID Card deleted successfully");
  } catch (err) {
    res.status(500).send("Error is there");
  }
});

app.delete("/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id,{ new: true });

    if (!employee) {
      return res.status(404).send("Employee not found");
    }

   res.send("Employee deleted successfully");
  } catch (err) {

    res.status(500).send("Error is there");
  }
});

app.listen(3000, () => {
  console.log("Server started ");
});
