const express=require('express')
const router=express.Router();
const {course,viewcourse,updatecourse,deletecourse}=require('../Controllers/coursecontrol')

// router.get('/',getUsers)
router.post('/addcourse',course)
router.get('/viewcourse',viewcourse)
router.put('/updatecourse/:id',updatecourse)
router.delete('/:id',deletecourse)


module.exports=router;