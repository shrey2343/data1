import express from 'express'
import mongoose from 'mongoose'
import Product from './models/product.js';

const app=express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/assignmentOnMongoDB').then(()=>{
    console.log("database connected");
}).catch((err)=>{
    console.log("error in connection");
});
app.post('/products', async (req, res) => {
  try {
    const products = new Product(req.body);
    const pro=await products.save();
    res.status(201).json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to add products" });
  }
});


app.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching products' });
  }
});

app.get('/products/category/:category', async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.category });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Error filtering products by category' });
  }
});


app.get('/products/cheap-instock', async (req, res) => {
  try {
    const products = await Product.find({ inStock: true, price: { $lt: 500 } });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Error filtering cheap in-stock products' });
  }
});


app.put('/products/update-price', async (req, res) => {
  try {
    const { name, newPrice } = req.body;
    const result = await Product.updateOne({ name }, { $set: { price: newPrice } });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Error updating price' });
  }
});

app.put('/products/mark-outofstock/:category', async (req, res) => {
  try {
    const result = await Product.updateMany({ category: req.params.category }, { $set: { inStock: false } });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Error updating stock status' });
  }
});



app.delete('/products/delete/:name', async (req, res) => {
  try {
    const result = await Product.deleteOne({ name: req.params.name });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Error deleting product' });
  }
});

app.delete('/products/delete-outofstock', async (req, res) => {
  try {
    const result = await Product.deleteMany({ inStock: false });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Error deleting out-of-stock products' });
  }
});

app.listen(3000,()=>{
    console.log("server started");
});

