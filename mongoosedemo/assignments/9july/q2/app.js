import express from 'express';
import mongoose from 'mongoose';
import Employee from './models/employee.js';
import IDCard from './models/idcard.js';

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/newdb').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});

app.post("/idcards", async (req, res) => {
  try {
    const idcard = new IDCard(req.body);
    const idcard1 = await idcard.save();
    res.status(201).send(idcard1);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.post("/employees", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    const employee1 = await employee.save();
    res.status(201).send(employee1);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.get("/employees", async (req, res) => {
  try {
    const employees = await Employee.find().populate('idcard');
    res.status(200).send(employees);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.get("/idcards", async (req, res) => {
  try {
    const idcards = await IDCard.find();
    res.status(200).send(idcards);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.get("/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('idcard');
    if (!employee) {
      return res.status(404).send();
    }
    res.send(employee);
  } catch (error) {
    res.status(500).send(error);
  }
});
app.get("/idcards/:id", async (req, res) => {
  try {
    const idcard = await IDCard.findById(req.params.id).populate('employee');
    if (!idcard) {
      return res.status(404).send();
    }
    res.send(idcard);
  } catch (error) {
    res.status(500).send(error);
  }
});
app.put("/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!employee) {
      return res.status(404).send();
    }
    res.send(employee);
  } catch (error) {
    res.status(400).send(error);
  }
}); 
app.put("/idcards/:id", async (req, res) => {
  try {
    const idcard = await IDCard.findByIdAndUpdate   (req.params.id, req.body, { new: true });
    if (!idcard) {
      return res.status(404).send();
    }
    res.send(idcard);
  } catch (error) {
    res.status(500).send(error);
  }
}); 
app.delete("/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).send();
    }
    res.send(employee);
  } catch (error) {
    res.status(500).send(error);
  }
}); 
app.delete("/idcards/:id", async (req, res) => {
  try {
    const idcard = await IDCard.findByIdAndDelete(req.params.id);
    if (!idcard) {
      return res.status(404).send();
    }
    res.send(idcard);
  } catch (error) {
    res.status(500).send(error);
  }
}); 
app.listen(3000, () => {
  console.log('Server started');
});