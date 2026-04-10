const express= require("express");
const router=express.Router();
const Patient=require("../models/Patient");

router.post("/", async(req, res)=>{
    try{
        const patient=new Patient(req.body);
        await patient.save();
        res.json(patient);
    }
    catch (err){
        res.status(500).json(err);
    }
});

router.get("/", async(req, res)=>{
    try{
        const patients=await Patient.find();
        res.json(patients);
    }catch(err){
        res.status(500).json(err);
    }
});

router.get("/:id", async(req,res)=>{
    try{
        const patient=await Patient.findById(req.params.id);
        if(!patient) return res.status(404).json({message:"Patient not found"});
        res.json(patient);
    }catch(err){
        res.status(500).json(err);
    }
});

router.put("/:id", async(req,res)=>{
    try{
        const updated = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.json(updated);
    }catch(err){
        res.status(500).json(err);
    }
});

router.delete("/:id", async(req, res)=>{
    try{
        await Patient.findByIdAndDelete(req.params.id);
        res.json({message:"Deleted successfully"});
    }catch(err){
        res.status(500).json(err);
    }
});

module.exports = router;