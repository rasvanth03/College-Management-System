const mongoose=require('mongoose');

const Faculty=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Authentication"
    },
    employeeId:String,
    courseId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Coursemanagement"
    },
    subjects:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"subjectTable"
        }
    ]
})

module.exports=mongoose.model("FacultyModule",Faculty)