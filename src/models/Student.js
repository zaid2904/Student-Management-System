// models/Student.js

import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  enrollmentNo: String,
  semester: Number,
});

const Student =
  mongoose.models.Student || mongoose.model("Student", studentSchema);

export default Student;
