import express from "express";
import { register,login ,logout,changePassword,getCourseProgress,updateCourseProgress,getUsers,clearCart,getOwnedCourses} from "../controller/Authcontroller.js";
import { authenticate } from "../middleware/authenticate.js";


const router = express.Router();

router.post("/Signup", register);
router.post("/Login", login);
router.get("/Logout",logout);
router.post("/change-password",authenticate,changePassword);
router.get('/progress/:courseId', authenticate, getCourseProgress);
router.post('/progress/:courseId', authenticate, updateCourseProgress);
router.get("/getuser", authenticate, getUsers);
router.delete("/clear-cart",authenticate,clearCart)
router.get("/owned-courses", authenticate, getOwnedCourses);


export default router;
