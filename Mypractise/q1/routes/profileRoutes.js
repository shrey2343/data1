import express, { Router } from 'express';
import User from '../models/user.js';
import Profile from '../models/profile.js'

const router = express.Router();

router.post('/addprofile',async(req,res)=>{
    
    try{
    const profile = new Profile(req.body);
    const profile1= await profile.save();
    res.json(profile1);
    }
    catch(err){
        console.log(err+"Failed to create")

    }
})

router.get('/getprofiles',async(req,res)=>{
    try{
        const profile=  await Profile.find().populate('user')
        res.json(profile);
    }
    catch(err){
        console.log(err+"cannot find")

    }
})
router.get('/getprofiles/:id',async(req,res)=>{
    try{
       const profile = await Profile.findById(req.params.id).populate('user')
       res.json(profile);
    }
    catch(err){
          console.log(err+"cannot find")

    }

})




router.delete('/removeprofile/:id',async(req,res)=>{
    try{
    const profile = await Profile.findByIdAndDelete(req.params.id)
    if(!profile){
        console.log("not found")
    }
    res.send("deleted")
}
catch(err){
    console.log("error is there")

}

})


export default router;