import bcrypt from 'bcrypt';
import Student from '../models/StudentModel.js';

// Signup controller
export const signup = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      level,
      age,
      gender,
      phone,
      education,
      englishGoal,
      learningStyle
    } = req.body;

    //  Basic check: Password should be at least 8 characters
    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password should be at least 8 characters long',
      });
    }

    //  Check if email already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    //  Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    //  Create new student
    const newStudent = new Student({
      name,
      email,
      password: hashedPassword,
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



