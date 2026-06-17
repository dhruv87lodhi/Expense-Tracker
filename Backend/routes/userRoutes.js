import express from 'express';
import {
    registerUser,
    loginUser,
    getCurrentUser,
    updateProfile,
    updatePassword
    
} from '../controllers/userController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

// protected routes
router.get('/me', authMiddleware, getCurrentUser);
router.post('/profile', authMiddleware, updateProfile);
router.post('/password', authMiddleware, updatePassword);

export default router;