import express from 'express';
const app = express();
app.use(express.json());
app.get('/', (req,res) => {
    res.send("welcome in express");
});
app.post('/add', (req, res) => {
    console.log(req.body);
    const name = req.body.name;

    res.send("Apka swagat he :" + name);
});
app.listen(4000, () => {
    console.log('Server started');
});