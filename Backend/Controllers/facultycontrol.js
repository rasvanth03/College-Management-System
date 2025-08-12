const express = require('express');
const facultySchema = require('../models/facultyschema');

exports.addfaculty = async (req, res) => {
  try {
    const faculty = new facultySchema(req.body);
    await faculty.save();
    res.status(200).json({ message: "Faculty added" });
  } catch (error) {
    console.error("Faculty add error:", error);
    res.status(500).json({ error: "Failed to add faculty" });
  }
};

exports.facultybyID=async(req,res)=>{
  try {
    const faculty = new facultySchema(req.body);
    console.log(req.body)
    await faculty.save();
    res.status(200).json({ message: "Faculty ans subject added" });
  } catch (error) {
    console.error("Faculty add error:", error);
    res.status(500).json({ error: "Failed to add faculty" });
  }
}

exports.viewfaculty= async(req,res)=>{
  try{
    const viewfac=await facultySchema.find();
    res.json(viewfac)
  }catch{
    console.log("viewfaculty error")
  }
}

