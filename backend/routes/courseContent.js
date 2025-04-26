import express from 'express';
import { addCourseContent, getCourseContent } from '../controller/courseContentController.js';
import { authenticate, isAdmin } from '../middleware/authenticate.js';

const router = express.Router();

router.post('/add/:courseId', authenticate, isAdmin, addCourseContent);  
router.get('/:courseId', getCourseContent);

export default router;
