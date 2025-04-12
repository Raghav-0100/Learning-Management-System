import express from "express";
import { register,login ,logout,changePassword} from "../controller/Authcontroller.js";
import { authenticate } from "../middleware/authenticate.js";

const router = express.Router();

router.post("/Signup", register);
router.post("/Login", login);
router.get("/Logout",logout);
router.post("/change-password",authenticate,changePassword);

export default router;
