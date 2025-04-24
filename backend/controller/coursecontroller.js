import Course from '../model/Course.js';
import { errorResponse } from '../response.js';
import User from '../model/UserModel.js';


export const addCourse = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      instructor,
      rating,
      price,
      category,
      whatYouWillLearn,
      courseIncludes
    } = req.body;

    const image = req.file
      ? `/uploads/${req.file.filename}`
      : "https://www.pngmart.com/files/23/Profile-PNG-Photo.png";

    const course = new Course({
      title,
      subtitle,
      instructor,
      rating,
      price,
      image,
      category,
      whatYouWillLearn: Array.isArray(whatYouWillLearn)
        ? whatYouWillLearn
        : [whatYouWillLearn],
      courseIncludes: Array.isArray(courseIncludes)
        ? courseIncludes
        : [courseIncludes]
    });

    await course.save();
    res.status(201).json({ message: 'Course added', course });
  } catch (error) {
    console.error(error);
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

export const getCourse= async(req,res) =>{
  try {
    const course = await Course.findById(req.params.courseId);
    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
};



export const updateCourse = async (req, res) => {
  try {
    const courseId = req.params.id;

    const {
      title,
      subtitle,
      instructor,
      rating,
      price,
      category,
      whatYouWillLearn,
      courseIncludes
    } = req.body;

    const updatedData = {
      title,
      subtitle,
      instructor,
      rating,
      price,
      category
    };

    if (whatYouWillLearn !== undefined) {
      updatedData.whatYouWillLearn = Array.isArray(whatYouWillLearn)
        ? whatYouWillLearn
        : typeof whatYouWillLearn === 'string'
        ? [whatYouWillLearn]
        : [];
    }

    if (courseIncludes !== undefined) {
      updatedData.courseIncludes = Array.isArray(courseIncludes)
        ? courseIncludes
        : typeof courseIncludes === 'string'
        ? [courseIncludes]
        : [];
    }


    if (req.file) {
      updatedData.image = `/uploads/${req.file.filename}`;
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      { $set: updatedData },
      { new: true, runValidators: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.status(200).json({
      message: "Course updated successfully",
      course: updatedCourse
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(400).json({ error: "Error updating course" });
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

export const addToCart = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    console.log("User before saving cart:", req.user);


    if (!req.user) {
      return res.status(404).json({ errors: "User not found" });
    }

    if (!req.user.cart.includes(courseId)) {
      req.user.cart.push(courseId);
      await req.user.save();
    }

    res.json({ message: "Course added", cart: req.user.cart });
  } catch (error) {
    res.status(500).json({ errors: "Error adding course: " + error.message });
  }
};


export const removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const courseId = req.params.courseId;

    
    user.cart = user.cart.filter(id => id && id.toString() !== courseId);
    await user.save();

    res.json({ message: 'Course removed from cart', cart: user.cart });
  } catch (err) {
    console.error("Error removing from cart:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};


export const getCartCourses = async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart');
  res.json(user.cart);
};

