const express=require('express');
const courseSchema=require('../models/courseschema');

exports.course= async(req,res)=>{
    try{
        const course=new courseSchema(req.body)
        await course.save();
        res.status(200).json({message:"courses added"})
    }catch{

    }
}

exports.viewcourse= async (req, res) => {
  try {
    const courses = await courseSchema.find(); 
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
};

exports.updatecourse = async (req, res) => {
  try {

    const updatedCourse = await courseSchema.findByIdAndUpdate(
      req.params.id,req.body,{new:true})

    if (!updatedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.status(200).json({ message: 'Course updated successfully' });
  } catch (error) {
    // console.error('Update course error:', error);
    res.status(500).json({ error: 'Error updating course' });
  }
};

exports.deletecourse=async(req,res)=>{
    try{
      await courseSchema.findByIdAndDelete(req.params.id)
       res.status(200).json({message:"deleted"})
    } catch (error){
      res.status(500).json({ error: 'Error delete course' });
    }
}
