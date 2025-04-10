import express from 'express';
import { addCategory, getCategories } from '../controller/categorycontroller.js';
import { authenticate, isAdmin } from '../middleware/authenticate.js';

const router = express.Router();

router.post('/add', authenticate, isAdmin, addCategory);
router.get('/all', getCategories);

export default router;
