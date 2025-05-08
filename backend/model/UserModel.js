import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: false, 
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: false, 
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true, 
  },
  picture: {
    type: String, 
  },
  role: {
    type: Boolean,
    default: false,
  },
  courseProgress: [
    {
      courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
      checkedLectures: { type: Map, of: Boolean }
    }
  ],  
  ownedCourses: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Course" }
  ],
  cart: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
  ],
  token: {
    type: String,
  },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
