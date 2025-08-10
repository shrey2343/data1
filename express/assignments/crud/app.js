import express from "express";

let app = express();
app.use(express.json())
let users = [
    {id:101, name: "mohit"},
    {id:102, name: "gourav"},
    {id:103, name: "umesh"},
]

app.get("/alluser", (req, res)=>{
    console.log("all user called here");
    res.json(users);
})


app.



app.listen(9000, ()=>{
    console.log("server started 1");
})