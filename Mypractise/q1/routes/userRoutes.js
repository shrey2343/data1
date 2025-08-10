import express, { Router } from 'express';
import User from '../models/user.js';
import Profile from '../models/profile.js'

const router = express.Router();

router.post('/adduser',async(req,res)=>{
    
    try{
    const user = new User(req.body);
    const user1= await user.save();
    res.json(user1);
    }
    catch(err){
        console.log(err+"Failed to create")

    }
})

router.get('/getusers',async(req,res)=>{
    try{
    const user=await User.find().populate('profile').sort({username:-1})
    res.json(user);
    }
    catch(err){
console.log(err+"cannot find user")
    }
})


router.get('/getusers/:id',async(req,res)=>{
    try{
       const user= await User.findById(req.params.id).populate('profile')
       res.json(user);
    }
    catch(err){
          console.log(err+"cannot find")

    }

})











router.put('/updateuser/:id',async(req,res)=>{
    try{
        const user = await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(!user){
            console.log("user not found")
        }else{
        res.json(user);
        }

    }
    catch(err){
        console.log(err+"error is there")

    }
})
router.delete('/removeuser/:id',async(req,res)=>{
    try{
    const user = await User.findByIdAndDelete(req.params.id)
    if(!user){
        console.log("not found")
    }
    res.send("deleted")
}
catch(err){
    console.log("error is there")

}

})

export default router;