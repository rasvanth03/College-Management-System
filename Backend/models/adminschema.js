const mongoose = require('mongoose');
const adminSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "faculty", "student"] }
}, { timestamps: true }); 

module.exports = mongoose.model("Authentication", adminSchema);
