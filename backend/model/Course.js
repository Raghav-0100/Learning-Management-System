import mongoose from 'mongoose';

const predefinedCategories = [
  'Development',
  'Design',
  'Writing',
  'Marketing',
  'VideoAnimation',
  'MusicAudio',
  'Business',
  'AIServices',
  'Lifestyle',
  'TechSupport'
];

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    subtitle: {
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
    learners: {
      type: Number,
      default: 0,
    },
    price: {
      type: Number, 
      required: true,
    },
    image: {
      type: String,
      default: "https://www.pngmart.com/files/23/Profile-PNG-Photo.png",
    },
    whatYouWillLearn: {
      type: [String],
      default: [],
    },
    courseIncludes: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      required: true,
      trim: true,
      enum: predefinedCategories,
    },
  },
);

const Course = mongoose.model('Course', courseSchema);
export default Course;
