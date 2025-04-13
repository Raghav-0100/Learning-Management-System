import React, { useEffect, useState } from 'react';
import {
  Box, TextField, Button, Typography, MenuItem, Select, InputLabel, FormControl, Grid, Card, CardContent, CardActions, Snackbar, Alert
} from '@mui/material';
import axios from 'axios';
import Navbar from './Navbar';
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';



function CourseManager() {
    
const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [courseForm, setCourseForm] = useState({
    title: '',
    instructor: '',
    rating: '',
    price: '',
    image: '',
    category: ''
  });

  const [alert, setAlert] = useState({ open: false, message: '', severity: 'success' });

  const predefinedCategories = ['Development', 'Design', 'Writing', 'Marketing','Video & Animation','Music & Audio','Business','AI Services','Lifestyle','Tech Support'];

  useEffect(() => {
    // fetchCourses();
  }, []);

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    console.log("🔐 Token used in header:", token);

    if (!token) {
      console.warn("⚠️ No token found in localStorage!");
    }

    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  };

  const handleAddCourse = async () => {
    try {
      const preparedCourse = {
        ...courseForm,
        rating: Number(courseForm.rating),
        price: Number(courseForm.price)
      };
      const response = await axios.post('http://localhost:5002/courses/add', preparedCourse, getAuthHeaders());
      console.log("Course added:", response.data);
      setCourseForm({ title: '', instructor: '', rating: '', price: '', image: '', category: '' });
      setAlert({ open: true, message: 'Course added successfully!', severity: 'success' });
  
      navigate(`/category/all/${preparedCourse.category}`);
    } catch (error) {
      console.error("Error adding course:", error.response?.data || error.message);
      const message = error.response?.data?.error || 'Error adding course';
      setAlert({ open: true, message, severity: 'error' });
    }
  };
  
  const handleDeleteCourse = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:5002/courses/delete/${id}`, getAuthHeaders());
      console.log("Course deleted:", response.data);
      setAlert({ open: true, message: 'Course deleted!', severity: 'info' });
    } catch (error) {
      console.error("Error deleting course:", error.response?.data || error.message);
      const message = error.response?.data?.error || 'Error deleting course';
      setAlert({ open: true, message, severity: 'error' });
    }
  };

  return (
    <>
      <Navbar />    
      <Box mb={4}>
        <Typography variant="h4" ml={3} mb={3} mt={2}>Course Management</Typography>
        <Typography variant="h6" ml={3}>Add Course</Typography>
        <Grid container spacing={2} mt={1}>
          {['title', 'instructor', 'rating', 'price', 'image'].map((field) => (
            <Grid item xs={12} sm={6} md={4} key={field}>
              <TextField
                fullWidth
                type={(field === 'rating' || field === 'price') ? 'number' : 'text'}
                label={field.charAt(0).toUpperCase() + field.slice(1)}
                value={courseForm[field]}
                onChange={(e) => setCourseForm({ ...courseForm, [field]: e.target.value })}
              />
            </Grid>
          ))}
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={courseForm.category}
                label="Category"
                onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
              >
                {predefinedCategories.map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
        <Box mt={2}>
          <Button variant="contained" onClick={handleAddCourse}>Add Course</Button>
        </Box>
      </Box>

      <Box>
        <Grid container spacing={2} mt={1}>
          {courses.map((course) => (
            <Grid item xs={12} sm={6} md={4} key={course._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{course.title}</Typography>
                  <Typography>Instructor: {course.instructor}</Typography>
                  <Typography>Rating: {course.rating}</Typography>
                  <Typography>Price: ₹{course.price}</Typography>
                  <Typography>Category: {typeof course.category === 'string' ? course.category : course.category?.name || 'N/A'}</Typography>
                </CardContent>
                <CardActions>
                  <Button color="error" onClick={() => handleDeleteCourse(course._id)}>Delete</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Snackbar
        open={alert.open}
        autoHideDuration={3000}
        onClose={() => setAlert({ ...alert, open: false })}
      >
        <Alert severity={alert.severity} onClose={() => setAlert({ ...alert, open: false })}>
          {alert.message}
        </Alert>
      </Snackbar>
      <Footer />
    </>
  );
}

export default CourseManager;
