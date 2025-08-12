const express=require('express')
const router=express.Router();
const {createUser,loginUser,getUsers,getFaculty,getAdmin,updateAdmin}=require('../Controllers/admincontrol')


router.post('/register',createUser);
router.post('/login', loginUser);
router.get('/allstudent',getUsers);
router.get('/allfaculty',getFaculty)
router.get('/alladmin',getAdmin)
router.put('/updateadmin/:id',updateAdmin)




module.exports=router;