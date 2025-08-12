const express = require("express");
const router = express.Router();
const { addSubject, viewSubject, listSubject } = require("../Controllers/subjectcontrol"); 

router.get("/viewsubject", viewSubject);
router.post("/addsubject", addSubject);
router.get("/:courseId", listSubject); 

module.exports = router;
