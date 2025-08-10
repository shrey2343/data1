import express from 'express'
import mongoose from 'mongoose'
import MenuItem from './models/menuitem.js';

const app=express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/assignmentOnMongoDB').then(()=>{
    console.log("database connected");
}).catch((err)=>{
    console.log("error in connection");
});


app.post('/menu/add', async (req, res) => {
    try {
        const item=new MenuItem(req.body);
        const menuitem=await item.save();
        res.status(201).json(menuitem);
    } catch (err) {
        res.status(500).json({ error: 'Error adding menu items' });
    }
});

app.get('/menuitems', async (req, res) => {
    try {
        const items = await MenuItem.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching  items' });
    }
});


app.get('/menu/veg', async (req, res) => {
    try {
        const items = await MenuItem.find({ isVeg: true });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching veg items' });
    }
});

app.get('/menu/category/:category', async (req, res) => {
    try {
        const items = await MenuItem.find({ category: req.params.category });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching category items' });
    }
});


app.get('/menu/under/200', async (req, res) => {
    try {
        const items = await MenuItem.find({ price: { $lt: 200 } });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching items below ₹200' });
    }
});


app.put('/menu/increase-nonveg-price', async (req, res) => {
    try {
        const result = await MenuItem.updateMany(
            { isVeg: false },
            { $mul: { price: 1.1 } }
        );
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'Error increasing non-veg item prices' });
    }
});

app.put('/menu/rename', async (req, res) => {
    try {
        const { oldName, newName } = req.body;
        const result = await MenuItem.updateOne(
            { itemName: oldName },
            { $set: { itemName: newName } }
        );
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'Error renaming item' });
    }
});

app.delete('/menu/delete-expensive', async (req, res) => {
    try {
        const result = await MenuItem.deleteMany({ price: { $gt: 200 } });
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'Error deleting expensive items' });
    }
});


app.delete('/menu/delete/:name', async (req, res) => {
    try {
        const result = await MenuItem.deleteOne({ itemName: req.params.name });
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'Error deleting item' });
    }
});


app.listen(3000,()=>{
    console.log("server started");
});


