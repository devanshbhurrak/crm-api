import express from 'express';
import { getProfile, loginUser, logoutUser, registerUser } from '../controllers/authController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const authRouter = express.Router()

authRouter.post('/register', registerUser);
authRouter.post('/login', loginUser);
authRouter.post('/logout', authMiddleware,  logoutUser);
authRouter.get("/profile", authMiddleware, getProfile);

export default authRouter;