import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config(); // ✅ Load .env variables

const createdb = mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("DB connected"))
  .catch((err) => console.log(err));

export default createdb;
