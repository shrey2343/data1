import express from 'express';

const app = express();

app.get('/', function(req,res) {
    //res.send('Welcome in our website :'+req.query.name+" and "+ req.query.address); 
    res.send(`welcome ${req.query.name} and address is 
        
        
        ${req.query.address}`);  
});
app.get('/about', function(req, res) {
    res.send('This is about page');
});
app.post("/addEmp", (req, res) => {
    res.send('employee added');
    console.log('employee added');
});
app.delete("/remove", (req,res) => {
    res.send('employee deleted');
});
app.listen(3000, () => {
    console.log('Server started');
});