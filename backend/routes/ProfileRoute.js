import express from "express";
import { createProfile, updateProfile, getProfile, uploadImageProfile} from "../controller/Profilecontroller.js";
import { authenticate } from "../middleware/authenticate.js";
import upload1 from '../middleware/upload1.js';
import Profile from '../model/ProfileModel.js';


const router = express.Router();



router.get('/user/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;

    const profile = await Profile.findOne({ user: userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post("/create", authenticate, createProfile);
router.put("/update/:id", authenticate, updateProfile);
router.get("/me", authenticate, getProfile);
router.post('/upload/:id', upload1.single('image'), uploadImageProfile);


export default router;




