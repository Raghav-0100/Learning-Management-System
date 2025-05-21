import React, { useEffect, useState } from 'react';
import Navbar from './Navbar.jsx';
import NewNavbar from './NavbarLinks/NewNavbar.jsx';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  MobileStepper,
  IconButton
} from "@mui/material";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import SwipeableViews from "react-swipeable-views";
import axios from 'axios';
import CourseCard from "./CourseCard.jsx";
import Instructors from "./NavbarLinks/Instructors.jsx";
import Footer from './Footer.jsx';
import { useTranslation } from 'react-i18next';


function Development() {
  const {t,i18n}=useTranslation();
  const [courses, setCourses] = useState([]);
  const [activeStep, setActiveStep] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [ownedCourseIds, setOwnedCourseIds] = useState([]);
  
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDevelopmentCourses();
  }, []);


  const fetchDevelopmentCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5002/category/all/Development");
      const data = res.data;
      if (Array.isArray(data)) {
        const formatted = data.map(course => ({
          ...course,
          price: Number(course.price) || 0,
          rating: Number(course.rating) || 0,
          bestseller: course.bestseller || false
        }));
        setCourses(formatted);

        const user = JSON.parse(localStorage.getItem("user")) || {};
        setIsAdmin(user.role === true);

        const ownedRes = await axios.get(
          "http://localhost:5002/user/owned-courses",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const ownedIds = ownedRes.data.ownedCourses.map(c => c._id);
        setOwnedCourseIds(ownedIds);

      } else {
        setCourses([]);
      }
    } catch (error) {
      console.error("Error fetching Development courses:", error);
      setCourses([]);
    }
  };


  const handleDeleteCourse = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5002/courses/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchDevelopmentCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };

  const chunkCourses = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const courseChunks = chunkCourses(courses, 4);

  const handleNext = () => {
    if (activeStep < courseChunks.length - 1) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1);
    }
  };

  return (
    <div>
      <Navbar />
       <NewNavbar/>
      <Container sx={{ mt: 8 }}>
                <Typography variant="h3"sx={{ fontWeight: "bold", fontFamily: 'Georgia, Times New Roman, Times, serif',mb:4,color:'#202040'}}>
              {t('development.title1')}
                </Typography>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
        {t('development.title2')}
        </Typography>
        <Typography variant="h6" gutterBottom>
        {t('development.title3')}
        </Typography>

        <Paper sx={{ p: 4, mb: 4, border: "1px solid #d1d7dc" }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
          {t('development.title4')}
          </Typography>

          <Box sx={{ mt: 3, fontFamily: 'inter san seriff' }}>
            <SwipeableViews index={activeStep} onChangeIndex={setActiveStep} enableMouseEvents>
              {courseChunks.map((chunk, idx) => (
                <Grid container spacing={2} key={idx}>
                  {chunk.map((course) => (
                    <Grid item xs={12} sm={6} md={3} key={course._id}>
                      <CourseCard course={course} 
                      isAdmin={isAdmin} 
                      isOwned={ownedCourseIds.includes(course._id)}
                      onDelete={handleDeleteCourse} />
                    </Grid>
                  ))}
                </Grid>
              ))}
            </SwipeableViews>

            <MobileStepper
              variant="dots"
              steps={courseChunks.length}
              position="static"
              activeStep={activeStep}
              sx={{ mt: 2, justifyContent: 'center' }}
              nextButton={
                <IconButton onClick={handleNext} disabled={activeStep === courseChunks.length - 1}>
                  <KeyboardArrowRight />
                </IconButton>
              }
              backButton={
                <IconButton onClick={handleBack} disabled={activeStep === 0}>
                  <KeyboardArrowLeft />
                </IconButton>
              }
            />
          </Box>
        </Paper>

        <Instructors />
      </Container>
      <Footer />
    </div>
  );
}

export default Development;