import Profile from "../model/ProfileModel.js";
import { errorResponse } from "../response.js";
import mongoose from 'mongoose';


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
    console.log("New Profile Created: ", newProfile);
    
    res.status(201).json({
      message: 'profileCreated',
      profile: newProfile
    });
  } catch (error) {
    console.log(error);
    errorResponse(res, 400, "Error occurring in profile creation");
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
      return errorResponse(res, 404, "Profile not found");
    }

    res.json({
      message: 'profileUpdated',
      profile: updatedProfile
    });
  } catch (error) {
    console.log(error);
    errorResponse(res, 400, "Error occurring in profile updating");
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user._id; 
    const profile = await Profile.findOne({ user: userId });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json({ profile });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, "Error fetching profile");
  }
};

export const uploadImageProfile = async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid profile ID" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const imageBase64 = req.file.buffer.toString("base64");
    const imageDataUrl = `data:${req.file.mimetype};base64,${imageBase64}`;

    const updatedProfile = await Profile.findByIdAndUpdate(
      id,
      { $set: { image: imageDataUrl } },
      { new: true, runValidators: true }
    );

    if (!updatedProfile) {
      return res.status(404).json({ error: "Profile not found" });
    }

    res.status(200).json({ message: "Image updated", profile: updatedProfile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error uploading image" });
  }
};
