import mongoose from 'mongoose';

const lectureSchema = new mongoose.Schema({
  title: { type: String, required: true },
  duration: { type: String, default: '—' },
  resource: { type: Boolean, default: false }
});

const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  duration: { type: String },
  lectures: [lectureSchema]
});

const courseContentSchema = new mongoose.Schema({
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  sections: [sectionSchema]
});

const CourseContent = mongoose.model('CourseContent', courseContentSchema);
export default CourseContent;
