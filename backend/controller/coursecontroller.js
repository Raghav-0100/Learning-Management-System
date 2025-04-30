import Course from '../model/Course.js';
import { errorResponse } from '../response.js';
import User from '../model/UserModel.js';

export const addCourse = async (req, res) => {
  try {
    const newCourse = new Course({
      title: req.body.title,
      subtitle: req.body.subtitle,
      instructor: req.body.instructor,
      rating: req.body.rating,
      price: req.body.price,
      category: req.body.category,
      whatYouWillLearn: req.body.whatYouWillLearn,
      courseIncludes: req.body.courseIncludes,
      image: req.file ? `/uploads/${req.file.filename}` : undefined
    });

    const savedCourse = await newCourse.save();  

    res.status(201).json(savedCourse);  
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create course' });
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

// export const getCourses = async (req, res) => {
//   try {
//     const courses = await Course.find(); // no populate
//     res.status(200).json(courses);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch courses' });
//   }
// };

export const getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch course' });
  }
};



export const updateCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;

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
   // console.log("User before saving cart:", req.user);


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


export const searchCourses = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: "Search query is missing" });
    }

    const results = await Course.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },    
        { instructor: { $regex: query, $options: 'i' } }  
      ]
    });

    res.status(200).json(results);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to search courses" });
  }
};


export const getmultiple= async (req, res) => {
  const { courseIds } = req.body;
  try {
    const courses = await Course.find({ _id: { $in: courseIds } });
    res.json({ courses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch course details" });
  }
};
