const mongoose = require("mongoose");
const Subject = require("../models/subjectschema");

exports.addSubject = async (req, res) => {
  try {
    const addsub = new Subject(req.body);
    await addsub.save();
    res.status(200).json({ message: "subject added" });
  } catch (error) {
    console.log("subject control error", error);
  }
};

exports.viewSubject = async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch subject" });
  }
};

exports.listSubject = async (req, res) => {
  try {
    const { courseId } = req.params;
    console.log("Course ID:", courseId);

    const result = await Subject.aggregate([
      { $match: { courseId: new mongoose.Types.ObjectId(courseId) } }
    ]);

    res.json(result);
  } catch (err) {
    console.error("Error fetching course with subjects:", err);
    res.status(500).json({ error: "Failed to fetch course with subjects" });
  }
};
