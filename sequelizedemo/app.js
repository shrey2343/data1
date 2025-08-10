import express from 'express';
import sequelize from './db.js';
import Product from './models/Product.js';
const app = express();
app.use(express.json());


sequelize.authenticate()
  .then(() => {
    console.log('Connected with database.');
  })
  .catch(err => {
    console.log('not connected');
  });
sequelize.sync()
  .then(() => {
    console.log('Database synced');
  });

  app.post('/addproducts', async (req, res) => {
      const product = await Product.create(req.body);
    //   res.json(product);
    res.send('Product added successfully');
  });
app.get('/products', async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
});
app.get('/', (req, res) => {
  res.send('Welcome in the world of sequelize');
});
app.get('/products/:id', async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (product) {
    res.status(200).json(product);
  } else {
    res.status(404).send('Product not found' );
  }
});
app.put('/productsupdateid/:id', async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (product) {
    await product.update(req.body);
    res.json(product);
  } else {
    res.status(404).send('Product not found');
  }
});
app.delete('/products/:id', async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (product) {
    await product.destroy();
    res.send('Product deleted ');
  } else {
    res.status.send('Product not deleted');
  }
  
});
app.listen(3000, () => {
  console.log('Server started');
});