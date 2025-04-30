import express from 'express';
import { addCourse, deleteCourse,updateCourse,getCourses , addToCart, removeFromCart, getCartCourses,getCourse,searchCourses,getmultiple} from '../controller/coursecontroller.js';
import { authenticate, isAdmin } from '../middleware/authenticate.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.post('/add', upload.single('image'), authenticate,isAdmin,addCourse);
router.delete('/delete/:id', authenticate, isAdmin, deleteCourse);
router.get('/all', getCourses);
router.put('/update/:courseId',authenticate,isAdmin,upload.single('image'),updateCourse)
router.get('/all1/:courseId',getCourse)

router.post('/cart/add/:courseId', authenticate, addToCart);
router.delete('/cart/remove/:courseId', authenticate, removeFromCart);
router.get('/cart', authenticate, getCartCourses);


router.get('/search', searchCourses);  
router.post('/getmultiple',getmultiple);


export default router;
