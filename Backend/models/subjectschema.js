const mongoose=require('mongoose');

const Subject=new mongoose.Schema({
        subjectname:String,
        courseId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Coursemanagement",
        },
        // facultyId:{
        //     type:mongoose.Schema.Types.ObjectId,
        //     ref:"Authentication"
        // },
        semester:Number
})
module.exports=mongoose.model("subjectTable",Subject)