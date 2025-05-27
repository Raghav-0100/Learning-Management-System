import Profile from "../model/ProfileModel.js";
import mongoose from 'mongoose';
import { successResponse, errorResponse } from "../response.js";
import i18n from '../i18n.js';

export const createProfile = async (req, res) => {
  try {
    const profile = new Profile({
      FullName: req.body.FullName,
      Email: req.body.Email,
      Headline: req.body.Headline,
      Bio: req.body.Bio,
      language: req.body.language,
      image: req.body.image || "https://www.pngmart.com/files/23/Profile-PNG-Photo.png", 
      user:req.user._id
    });

    const newProfile = await profile.save();
 //   console.log("New Profile Created: ", newProfile);
    
    res.status(201).json({
      message: res.__('createProfile.success'),
      profile: newProfile
    });
  } catch (error) {
    console.log(error);
    errorResponse(res, 400, res.__('createProfile.error'));
  }
};

export const updateProfile = async (req, res) => {
  try {
    const updatedProfile = await Profile.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          FullName: req.body.FullName,
          Email: req.body.Email,
          Headline: req.body.Headline,
          Bio: req.body.Bio,
          language: req.body.language,
          image: req.body.image,
        }
      },
      { new: true, runValidators: true }
    );

    if (!updatedProfile) {
      return errorResponse(res, 404, res.__('updateProfile.error1'));
    }

    res.json({
      message: res.__('updateProfile.success'),
      profile: updatedProfile
    });
  } catch (error) {
    console.log(error);
    errorResponse(res, 400, res.__('updateProfile.error2'));
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user._id; 
    const profile = await Profile.findOne({ user: userId });

    if (!profile) {
      return res.status(404).json({ message: res.__('getProfile.error1')});
    }

    res.json({ profile });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, res.__('getProfile.error2'));
  }
};

export const uploadImageProfile = async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: res.__('uploadImageProfile.error1') });
    }

    if (!req.file) {
      return res.status(400).json({ error: res.__('uploadImageProfile.error2') });
    }

    const imageBase64 = req.file.buffer.toString("base64");
    const imageDataUrl = `data:${req.file.mimetype};base64,${imageBase64}`;

    const updatedProfile = await Profile.findByIdAndUpdate(
      id,
      { $set: { image: imageDataUrl } },
      { new: true, runValidators: true }
    );

    if (!updatedProfile) {
      return res.status(404).json({ error: res.__('uploadImageProfile.error3') });
    }

    res.status(200).json({ message: res.__('uploadImageProfile.success'), profile: updatedProfile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: res.__('uploadImageProfile.error4') });
  }
};
