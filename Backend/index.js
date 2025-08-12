const express=require('express');
const cors=require('cors');
require('dotenv').config();
const mongoose=require('mongoose')
const connectDB=require('./config/database')
const authRoutes = require('./router/authroutes');
const courseRoutes=require('./router/courseroutes');
const studentRoutes=require('./router/studentrouter');
const subjectRoutes=require('./router/subjectroutes');
const facultyRoutes=require('./router/facultyroutes');

const app=express();
app.use(cors(),express.json());

//Database
connectDB();

app.use('/auth', authRoutes);
app.use('/course',courseRoutes);
app.use('/student',studentRoutes);
app.use('/subject',subjectRoutes)
app.use('/faculty',facultyRoutes)




app.listen(process.env.ADMIN_PORT,()=>{
    console.log(`server is running in ${process.env.ADMIN_PORT}`)
})