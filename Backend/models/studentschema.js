const mongoose=require('mongoose');
const studentSchema=new mongoose.Schema({
    rollNumber:String,
    department:String,
    year:Number,
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Authentication',
    },
    courseId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Coursemanagement'
    }
});

module.exports=mongoose.model('Studentmodule',studentSchema)
