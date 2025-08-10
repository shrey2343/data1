import express from "express";
import { DataTypes, Sequelize } from "sequelize";
const app = express();
import cors from "cors";
app.use(express.json());

app.use(cors());

const sequelize = new Sequelize("fullstack","root","Shrey@2343",{

    host:"localhost",
    dialect:"mysql"
});

 const Student = sequelize.define("student",{

    name:{type:DataTypes.STRING},
    age:{type:DataTypes.INTEGER},
    course:{type:DataTypes.STRING}
 })

 await sequelize.sync();

 console.log("database connected");


app.post("/student",async (req,res)=>{

    try {
        const student = await Student.create(req.body);

        res.json(student);
    } catch (error) {
        
        res.status(500).send("error is there")

    }
})

app.get("/student",async(req,res)=>{

    try {
        const students = await Student.findAll();
        res.json(students);
    } catch (error) {
        
        res.status(400).send(error)
    }
})

app.delete("/student/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        await Student.destroy({
            where:{
                id
            }
        });
        res.json({message:"student deleted"});
    } catch (error) {
        res.status(500).json({error:error.message});
    }
})

app.put("/student/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const student = await Student.update(req.body,{
            where:{
                id
            }
        });
        res.send("student updated");
    } catch (error) {
        res.status(500).send("some error is there");
    }
});

app.listen(3000,()=>{

    console.log("server started");
 })
