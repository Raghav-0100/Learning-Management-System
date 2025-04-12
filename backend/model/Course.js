import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    instructor: {
      type: String,
      trim: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    price: {
      type: Number, 
      required: true,
    },
    image: {
      type: String,
      default: "https://www.pngmart.com/files/23/Profile-PNG-Photo.png",
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
  },

);

const Course = mongoose.model('Course', courseSchema);
export default Course;
