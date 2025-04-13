import Course from '../model/Course.js';


export const addCourse = async (req, res) => {
  try {
    const { title,instructor,rating,price,image,category } = req.body;

    const course = new Course({
      title,
      instructor,
      rating,
      price,
      image,
      category
    });

    await course.save();
    res.status(201).json({ message: 'Course added', course });
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: 'Failed to add course' });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Course deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete course' });
  }
};

export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate('category');
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
};


export const getCoursesByCategory = async (req, res) => {
  try {
    const categoryName = req.params.name;
    const courses = await Course.find({ category: categoryName });
    res.status(200).json(courses);
  } catch (error) {
    console.error("Error fetching category courses:", error);
    res.status(500).json({ error: 'Failed to fetch category courses' });
  }
};
