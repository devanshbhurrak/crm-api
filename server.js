import express from 'express'
import cors from 'cors';
import dotevn from 'dotenv'
import connectDB from './config/db.js';
import authRouter from './routes/auth.js';
import cookieParser from 'cookie-parser';
import enquiryRouter from './routes/enquiry.js';

dotevn.config()
connectDB()

const PORT = process.env.PORT || 4000
const app = express()

app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/user', authRouter);
app.use('/api/enquiries', enquiryRouter);

app.listen(PORT, () => (
    console.log(`Server is running on port ${PORT}`)
))