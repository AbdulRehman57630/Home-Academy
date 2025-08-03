import express from 'express';
import {
  signup,

 
} from '../controllers/studentController.js'; // Adjust path if needed

const router = express.Router();

// Public routes
router.post('/signup', signup);




export default router;
