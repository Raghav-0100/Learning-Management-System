import React, { useEffect, useState } from 'react';
import {
  Container, Paper, Box, TextField, Button, Typography,
  MenuItem, Select, InputLabel, FormControl, Snackbar, Alert,Grid
} from '@mui/material';
import axios from 'axios';
import Navbar from './Navbar';
import Footer from './Footer';
import { useParams,useNavigate } from 'react-router-dom';
import ImageUploadField from './ImageUploadField';
import { useTranslation } from 'react-i18next'; 


function CourseManager() {
const { courseId } = useParams();
  const navigate = useNavigate();
  const {t,i18n}= useTranslation();
  const [courses, setCourses] = useState([]);
  const [courseForm, setCourseForm] = useState({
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

  const [alert, setAlert] = useState({ open: false, message: '', severity: 'success' });

  const predefinedCategories = [
    'Development', 'Design', 'Writing', 'Marketing',
    'VideoAnimation', 'MusicAudio', 'Business', 'AIServices',
    'Lifestyle', 'TechSupport'
  ];

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      headers: { Authorization: `Bearer ${token}` }
    };
  };

  const handleAddCourse = async () => {
    try {
      const formData = new FormData();
      formData.append('title', courseForm.title);
      formData.append('subtitle', courseForm.subtitle);
      formData.append('instructor', courseForm.instructor);
      formData.append('rating', Number(courseForm.rating));
      formData.append('price', Number(courseForm.price));
      formData.append('image', courseForm.image);
      formData.append('category', courseForm.category);
  
      const wylArray = courseForm.whatYouWillLearn.split(',').map(item => item.trim());
      const ciArray = courseForm.courseIncludes.split(',').map(item => item.trim());
  
      wylArray.forEach(item => formData.append('whatYouWillLearn', item));
      ciArray.forEach(item => formData.append('courseIncludes', item));




      const response = await axios.post(
        'http://localhost:5002/courses/add',
        formData,
        {
          ...getAuthHeaders(),
          headers: {
            ...getAuthHeaders().headers,
            'Content-Type': 'multipart/form-data'
          }
        }
      );
  
      console.log("Course added:", response.data);
  
      const createdCourseId = response.data._id; 
      console.log("newId",createdCourseId);
  
      setCourseForm({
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
  
      setAlert({ open: true, message: 'Course added successfully!', severity: 'success' });
      navigate(`/addcoursecontent/${createdCourseId}`);
  
    } catch (error) {
      console.error("Error adding course:", error.response?.data || error.message);
      const message = error.response?.data?.error || 'Error adding course';
      setAlert({ open: true, message, severity: 'error' });
    }
  };
  

  return (
    <>
      <Navbar />
         <Box sx={{ flexGrow: 1,mb:5,mt:5 }}>
              <Grid container  justifyContent="center">
      <Grid item xs={12} sm={12} md={6}>
      <Box sx={{alignItems: "flex-start", margin: "2rem 1rem",  objectFit: "cover" }}>
        <img
          alt="Update Illustration"
          src="https://frontends.udemycdn.com/components/auth/desktop-illustration-x1.webp"
          style={{ width: "400px", height: "auto", objectFit: "cover" }}
        />
        </Box>
</Grid>
       <Grid item xs={12} sm={12} md={6}>
        <Box style={{ flex: 1, minWidth: 300, maxHeight: 900 ,mb:5}}>
          <Paper elevation={3} sx={{ p: 2, maxWidth: 500, ml: 3,mb:5 }}>
            <Typography variant="h4" mb={2} sx={{ fontWeight: "bold", fontFamily: "Inter,sans-serif" }}>{t('coursemanager.title1')}</Typography>
            <Typography variant="h6" mb={2}>{t('coursemanager.title2')}</Typography>

            <Box display="flex" flexDirection="column" gap={2}>
              <TextField label={t('coursemanager.title3')} fullWidth size="small" value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} />
              <TextField label={t('coursemanager.title4')} fullWidth size="small" value={courseForm.subtitle} onChange={(e) => setCourseForm({ ...courseForm, subtitle: e.target.value })} />
              <TextField label={t('coursemanager.title5')} fullWidth size="small" value={courseForm.instructor} onChange={(e) => setCourseForm({ ...courseForm, instructor: e.target.value })} />
              <TextField label={t('coursemanager.title6')} type="number" fullWidth size="small" value={courseForm.rating} onChange={(e) => setCourseForm({ ...courseForm, rating: e.target.value })} />
              <TextField label={t('coursemanager.title7')} type="number" fullWidth size="small" value={courseForm.price} onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })} />

              <TextField
                label={t('coursemanager.title8')}
                fullWidth
                size="small"
                multiline
                rows={3}
                value={courseForm.whatYouWillLearn}
                onChange={(e) => setCourseForm({ ...courseForm, whatYouWillLearn: e.target.value })}
              />

              <TextField
                label={t('coursemanager.title9')}
                fullWidth
                size="small"
                multiline
                rows={3}
                value={courseForm.courseIncludes}
                onChange={(e) => setCourseForm({ ...courseForm, courseIncludes: e.target.value })}
              />

              <ImageUploadField courseForm={courseForm} setCourseForm={setCourseForm} />

              <FormControl fullWidth size="small">
                <InputLabel>{t('coursemanager.title10')}</InputLabel>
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

              <Button variant="contained" onClick={handleAddCourse} sx={{ mt: 2, textTransform: 'none' }}>
              {t('coursemanager.title11')}
              </Button>
            </Box>
          </Paper>
      </Box>
          </Grid>
          </Grid>
          </Box>
      <Snackbar open={alert.open} autoHideDuration={3000} onClose={() => setAlert({ ...alert, open: false })}>
        <Alert severity={alert.severity} onClose={() => setAlert({ ...alert, open: false })}>
          {alert.message}
        </Alert>
      </Snackbar>

<Footer/>
    </>
  );
}

export default CourseManager;
