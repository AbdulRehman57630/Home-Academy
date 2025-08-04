import bcrypt from 'bcrypt';
import Student from '../models/StudentModel.js';

// Signup controller
export const signup = async (req, res) => {
  try {
    const {
      name,
      email,
      level,
      age,
      gender,
      phone,
      education,
      englishGoal,
      learningStyle
    } = req.body;

    //  Basic check: Password should be at least 8 characters
  

    //  Check if email already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    //  Create new student
    const newStudent = new Student({
      name,
      email,
      level,
      age,
      gender,
      phone,
      education,
      englishGoal,
      learningStyle
    });

    //  Save to database
    await newStudent.save();

    res.status(201).json({ message: 'Student registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error during signup', error: err.message });
  }
};



