import express from 'express';
import { addCourseContent, getCourseContent , updateCourseContent} from '../controller/courseContentController.js';
import { authenticate, isAdmin } from '../middleware/authenticate.js';

const router = express.Router();

router.post('/add/:courseId', authenticate, isAdmin, addCourseContent);  
router.get('/:courseId', getCourseContent);
router.put('/update/:courseId', authenticate, isAdmin, updateCourseContent); 

export default router;



