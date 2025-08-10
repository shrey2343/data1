import express from 'express';
const app = express();
app.use('/admin', (req,res,next) => {
    console.log("Request received" ,Date.now());
    next();
});

app.get('/', (req,res) => {
    res.send("welcome in express");
});
app.listen(3000, () => {
    console.log('Server started');
});

//In the above example f.use is a method in express used to mount middleware functions.
//Middleware functions are the functions that have access to the request object (req), the response object (res), and the next middleware function.
//app.use(path,(req,res,next,err))
//app(path,callback)
//If path is not given then middleware will be applied to all the roots.
//If path is given then middleware will be applied to that path only.Example:app.use('/admin', (req, res) => {