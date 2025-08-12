const express=require('express');
const studentschema = require('../models/studentschema');

exports.addstudents=async (req,res)=>{
    try{
         const addstu= new studentschema(req.body)
         await addstu.save();
         res.status(200).json({message:"student added"})
    }catch{
        
    }
}

exports.viewstudents=async (req,res) => {
    try{
        const viewstu=await studentschema.find();
        res.json(viewstu)
    }
    catch{
        console.log("view student error")
    }
}

exports.updatestudents=async(req,res)=>{
    try{
        const update=await studentschema.findByIdAndUpdate(req.body,req.params.id,{new:true})
        res.status(200).json({message:"value updated"})
    }catch(error){
        console.log("update error",error)
    }
}