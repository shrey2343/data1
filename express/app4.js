import express from 'express';
const app = express();

app.use(express.urlencoded({ extended: true }));
app.post('/add', (req, res) => {
    console.log(req.body);

    res.send("Welcome : "+ req.body.name);
});
app.listen(3000, () => {
    console.log('Server started ');
});