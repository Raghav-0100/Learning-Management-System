import CourseContent from '../model/CourseContent.js';

export const addCourseContent = async (req, res) => {
  try {
    const { sections } = req.body;
    const courseId = req.params.courseId;  

    const content = await CourseContent.create({ courseId, sections });
    res.status(201).json(content);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add course content', details: err.message });
  }
};

export const getCourseContent = async (req, res) => {
  try {
    const content = await CourseContent.findOne({ courseId: req.params.courseId });
    if (!content) return res.status(404).json({ error: 'Course content not found' });
    res.status(200).json(content);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch course content', details: err.message });
  }
};



export const updateCourseContent = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { sections } = req.body;

    const content = await CourseContent.findOneAndUpdate(
      { courseId },
      { sections },
      { new: true }
    );

    if (!content) {
      return res.status(404).json({ error: 'Course content not found' });
    }

    res.status(200).json({ message: 'Course content updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update course content' });
  }
};