const express=require('express');
const router=express.Router();
const{addfaculty,facultybyID,viewfaculty}=require('../Controllers/facultycontrol');

router.post("/addfaculty",addfaculty);
router.post('/facultybyID',facultybyID)
router.get('/viewfaculty',viewfaculty)

module.exports=router;