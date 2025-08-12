const mongoose=require('mongoose');

const courseSchema=new mongoose.Schema({
    name:String,
    duration:{type:String},
    department:{type:String}
})

module.exports=mongoose.model("Coursemanagement",courseSchema)