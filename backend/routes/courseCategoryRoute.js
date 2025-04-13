import express from 'express';
import { getCoursesByCategory } from '../controller/coursecontroller.js';

const router = express.Router();

router.get('/all/:name', getCoursesByCategory); 

export default router;
