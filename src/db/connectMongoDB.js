import mongoose from 'mongoose';
import { Student } from '../models/student.js';

export const connectMongoDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    await mongoose.connect(mongoUrl);
    console.log(`✅ Database connection success!`);

    // await Student.syncIndexes();
    // console.log(`✅ Index sync success!`);
  } catch (error) {
    console.error(`❌ Error connecting to database`, error.message);
    process.exit(1);
  }
};
