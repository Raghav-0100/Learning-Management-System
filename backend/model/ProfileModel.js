import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema({
  FullName: {
    type: String,
    required: true
  },
  Email: {
    type: String,
    required: true
  },
  Headline: {
    type: String,
  },
  Bio: {
    type: String
  },
  language: {
    type: String,
    required: true,
    enum: ['English','Punjabi','Hindi','Japanese','Spanish'] 
  },
  image: {
    type: String,
    default: "https://www.pngmart.com/files/23/Profile-PNG-Photo.png" 
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", 
    required: true
  }
});

const Profile = mongoose.model("Profile", ProfileSchema);
export default Profile;
