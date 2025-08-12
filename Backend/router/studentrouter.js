const express=require('express')
const router=express.Router();
const {addstudents,viewstudents,updatestudents}=require('../Controllers/studentcontrol');

router.post('/addstudent',addstudents)
router.get('/viewstudent',viewstudents)
router.put('/updatestudent/:id',updatestudents)


module.exports=router;