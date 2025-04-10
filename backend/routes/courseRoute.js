import express from 'express';
import { addCourse, deleteCourse, getCourses } from '../controller/coursecontroller.js';
import { authenticate, isAdmin } from '../middleware/authenticate.js';

const router = express.Router();

router.post('/add', authenticate, isAdmin, addCourse);
router.delete('/delete/:id', authenticate, isAdmin, deleteCourse);
router.get('/all', getCourses);

export default router;
