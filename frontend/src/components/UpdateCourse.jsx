import React, { useEffect, useState } from 'react';
import {
  Container, Paper, Box, TextField, Button, Typography,
  MenuItem, Select, InputLabel, FormControl, Snackbar, Alert
} from '@mui/material';
import axios from 'axios';
import Navbar from './Navbar';
import Footer from './Footer';
import { useParams, useNavigate } from 'react-router-dom';
import UploadImageField from './UploadImageField1.jsx';

const predefinedCategories = [
  "Development", "Design", "Writing", "Marketing",
  "VideoAnimation", "MusicAudio", "Business", "AIServices",
  "Lifestyle", "TechSupport"
];

function UpdateCourse() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    title: '',
    subtitle: '',
    instructor: '',
    rating: '',
    price: '',
    image: null,
    category: '',
    whatYouWillLearn: '',
    courseIncludes: ''
  });

  const [newImageFile, setNewImageFile] = useState(null);
  const [alert, setAlert] = useState({ open: false, message: '', severity: 'success' });

  
useEffect(() => {
  fetchCourseData();
}, [courseId]);



  const fetchCourseData = async () => {
    try {
      const res = await axios.get(`http://localhost:5002/courses/all1/${courseId}`);
  
      const courseData = res.data;

      setCourse({
        ...courseData,
        whatYouWillLearn: courseData.whatYouWillLearn?.join(', ') || '',
        courseIncludes: courseData.courseIncludes?.join(', ') || ''
      });
    } catch (error) {
      console.error("Failed to fetch course data:", error);
    }
  };




  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      headers: { Authorization: `Bearer ${token}` }
    };
  };

  const handleUpdateCourse = async () => {
    try {
      const formData = new FormData();
      formData.append('title', course.title);
      formData.append('subtitle', course.subtitle);
      formData.append('instructor', course.instructor);
      formData.append('rating', Number(course.rating));
      formData.append('price', Number(course.price));
      formData.append('category', course.category);

      const whatYouWillLearnArray = course.whatYouWillLearn.split(',').map(item => item.trim());
      const courseIncludesArray = course.courseIncludes.split(',').map(item => item.trim());

      whatYouWillLearnArray.forEach(item => formData.append('whatYouWillLearn', item));
      courseIncludesArray.forEach(item => formData.append('courseIncludes', item));

      if (newImageFile) {
        formData.append('image', newImageFile);
      }

      await axios.put(
        `http://localhost:5002/courses/update/${courseId}`,
        formData,
        {
          ...getAuthHeaders(),
          headers: {
            ...getAuthHeaders().headers,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      setAlert({ open: true, message: 'Course updated successfully!', severity: 'success' });

      setTimeout(() => {
        navigate('/manage-courses');
      }, 1500);

    } catch (error) {
      console.error('Error updating course:', error.response?.data || error.message);
      const message = error.response?.data?.error || 'Error updating course';
      setAlert({ open: true, message, severity: 'error' });
    }
  };

  const handleUpdateContentCourse=async()=>{
    navigate(`/updatecoursecontent/${courseId}`);
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />
      <div style={{ mb: 2, display: "flex", flexDirection: "row", alignItems: "flex-start", margin: "3rem 2rem", gap: "3rem", flexWrap: "wrap" }}>
        <img
          alt="Update Illustration"
          src="https://frontends.udemycdn.com/components/auth/desktop-illustration-x1.webp"
          style={{ width: "400px", height: "auto", objectFit: "cover", marginRight: "15px" }}
        />

        <div style={{ flex: 1, minWidth: 300, maxHeight: 900 }}>
          <Paper elevation={3} sx={{ p: 2, maxWidth: 500, ml: 10 }}>
            <Typography variant="h4" mb={2} sx={{ fontWeight: "bold", fontFamily: "Inter, sans-serif" }}>Course Management</Typography>
            <Typography variant="h6" mb={2}>Update Course</Typography>

            <Box display="flex" flexDirection="column" gap={2}>
              <TextField label="Title" fullWidth size="small" name="title" value={course.title} onChange={handleChange} />
              <TextField label="Subtitle" fullWidth size="small" name="subtitle" value={course.subtitle} onChange={handleChange} />
              <TextField label="Instructor" fullWidth size="small" name="instructor" value={course.instructor} onChange={handleChange} />
              <TextField label="Rating" type="number" fullWidth size="small" name="rating" value={course.rating} onChange={handleChange} />
              <TextField label="Price" type="number" fullWidth size="small" name="price" value={course.price} onChange={handleChange} />

          
              <TextField
                label="What You Will Learn (comma separated)"
                fullWidth
                size="small"
                multiline
                rows={3}
                name="whatYouWillLearn"
                value={course.whatYouWillLearn}
                onChange={handleChange}
              />

        
              <TextField
                label="Course Includes (comma separated)"
                fullWidth
                size="small"
                multiline
                rows={3}
                name="courseIncludes"
                value={course.courseIncludes}
                onChange={handleChange}
              />

              <UploadImageField newImageFile={newImageFile} setNewImageFile={setNewImageFile} />

              <FormControl fullWidth size="small">
                <InputLabel>Category</InputLabel>
                <Select
                  name="category"
                  value={course.category}
                  label="Category"
                  onChange={handleChange}
                >
                  {predefinedCategories.map((cat) => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button variant="contained" onClick={handleUpdateCourse} sx={{ mt: 2, textTransform: 'none' }}>
                Update Course
              </Button>
              <Button variant="contained" onClick={handleUpdateContentCourse} sx={{ mt: 2, textTransform: 'none' }}>
                Update Content Course
              </Button>
            </Box>
          </Paper>
        </div>
      </div>

      <Snackbar open={alert.open} autoHideDuration={3000} onClose={() => setAlert({ ...alert, open: false })}>
        <Alert severity={alert.severity} onClose={() => setAlert({ ...alert, open: false })}>
          {alert.message}
        </Alert>
      </Snackbar>

      <Footer />
    </div>
  );
}

export default UpdateCourse;
