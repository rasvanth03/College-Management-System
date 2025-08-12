const Authentication = require('../models/adminschema');
const bcrypt = require('bcrypt');
const express=require('express');

// REGISTER USER
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existUser = await Authentication.findOne({ email });
    if (existUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new Authentication({
      name,
      email,
      password: hashedPassword,
      role,
    });

    const saved = await user.save();
    res.status(201).json({ message: 'User created successfully', user: saved });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// LOGIN USER
exports.loginUser = async (req, res) => {

  const { email, password } = req.body;
  try {
      const { email, password } = req.body
      if (!email || !password) return res.status(400).json({ error: 'Missing credentials' })

    const user = await Authentication.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'Invalid Email' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid Password' });
    }

    res.status(200).json({ message: 'Login successful', email: user.email ,role:user.role});

  } catch (err) {
    res.status(500).json({ error: 'server error'});
  }
};

// get all student
exports.getUsers = async (req, res) => {
try {
const users = await Authentication.find({role:"student"});
res.json(users);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

// get all faculty
exports.getFaculty=async(req,res)=>{
  try{
    const faculty=await Authentication.find({role:"faculty"})
    res.json(faculty)
  } catch (err) {
    res.status(500).json({error:err.message})
  }
}

//get all admin
exports.getAdmin=async(req,res)=>{
  try{
    const admin=await Authentication.find({role:"admin"})
    res.json(admin)
  }catch(err){
       res.status(500).json({error:err.message})
  }
}


//update admin
exports.updateAdmin=async(req,res)=>{
  try{
      const updateAdmin=await Authentication.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.status(200).json({message:'admin updated'})
  }catch(err){
    res.status(500).json({error:"update admin error"})
  }
}