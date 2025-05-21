import React, { useState, useEffect } from 'react';
import Navbar from '../Navbar.jsx';
import NewNavbar from './NewNavbar.jsx';
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
  Box,
  MobileStepper,
  IconButton,
  Grid,
} from "@mui/material";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import SwipeableViews from "react-swipeable-views";
import CourseCard from "../CourseCard.jsx";
import Instructors from "./Instructors.jsx";
import Footer from '../Footer.jsx';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

function Courses() {
  const [category, setCategory] = useState("Most popular");
  const {t,i18n}=useTranslation();
  const [allCourses, setAllCourses] = useState({});
  const [activeStep, setActiveStep] = useState(0);
    const [isAdmin, setIsAdmin] = useState(false);
      const [ownedCourseIds, setOwnedCourseIds] = useState([]);

      const token = localStorage.getItem("token");

  useEffect(() => {
    const setup = async () => {
      try {
  
        const res = await axios.get("http://localhost:5002/courses/all");
        const grouped = res.data.reduce((acc, course) => {
          const cat = course.category || "Uncategorized";
          acc[cat] = acc[cat] || [];
          acc[cat].push(course);
          return acc;
        }, {});
        setAllCourses(grouped);
        const firstCat = Object.keys(grouped)[0] || "";
        setCategory(firstCat);

        const user = JSON.parse(localStorage.getItem("user")) || {};
        setIsAdmin(user.role === true);

        const ownedRes = await axios.get(
          "http://localhost:5002/user/owned-courses",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const ownedIds = ownedRes.data.ownedCourses.map(c => c._id);
        setOwnedCourseIds(ownedIds);
      } catch (err) {
        console.error("Error setting up CourseSection:", err);
      }
        // } finally {
      //   setLoading(false);
      // }
    };
    setup();
  }, [token]);


  // useEffect(() => {
  //   fetchCourses();
  // }, []);

  // const fetchCourses = async () => {
  //   try {
  //     const res = await axios.get("http://localhost:5002/courses/all");
  //     const courses = res.data;

  //     const grouped = courses.reduce((acc, course) => {
  //       const cat = course.category || "Uncategorized";
  //       if (!acc[cat]) acc[cat] = [];
  //       acc[cat].push(course);
  //       return acc;
  //     }, {});

  //     setAllCourses(grouped);

  //     const categories = Object.keys(grouped);
  //     if (categories.length > 0) {
  //       setCategory(categories[0]);
  //     }

  //   } catch (err) {
  //     console.error("Error fetching courses:", err);
  //   }
  // };

  const handleNext = () => {
    if (activeStep < chunkCourses(allCourses[category] || [], 4).length - 1) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((prevStep) => prevStep - 1);
    }
  };

  const chunkCourses = (courses, size) => {
    const chunks = [];
    for (let i = 0; i < courses.length; i += size) {
      chunks.push(courses.slice(i, i + size));
    }
    return chunks;
  };


  // const checkAdminStatus = () => {
  //   const user = JSON.parse(localStorage.getItem("user"));
  //   if (user && user.role === true) {
  //     setIsAdmin(true);
  //   }
  // };
  

  const handleDeleteCourse = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5002/courses/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };


  const courseChunks = chunkCourses(allCourses[category] || [], 4);

  return (
    <div>
      <Navbar />
      <NewNavbar />
      <Container sx={{ mt: 8 }}>
            <Typography variant="h3" sx={{ fontWeight: "bold", fontFamily: 'Georgia, Times New Roman, Times, serif',mb:4,color:'#202040'}}>
            {t('course.title1')}
            </Typography>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
          {t('course.title2')}
        </Typography>
        <Typography variant="h6" gutterBottom sx={{color:'#666'}}>
          {t('course.title3')}
        </Typography>

        <Tabs
          value={category}
          onChange={(e, newValue) => {
            setCategory(newValue);
            setActiveStep(0);
          }}
          sx={{ mb: 4 ,textTransform:'none'}}
        >
          {Object.keys(allCourses).map((courseCat, index) => (
            <Tab key={index} label={courseCat} value={courseCat}        sx={{ fontFamily: "Inter, sans-serif", textTransform: "none" }} />
          ))}
        </Tabs>

        <Paper sx={{ p: 4, mb: 4, border: "1px solid #d1d7dc" }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
            {t('course.title4')} {category} {t('course.title1')}
          </Typography>

          <Box sx={{ position: "relative", mt: 3, fontFamily: 'Inter, sans-serif' }}>
            <SwipeableViews index={activeStep} onChangeIndex={setActiveStep} enableMouseEvents>
              {courseChunks.map((chunk, index) => (
                <Grid container spacing={2} key={index}>
                  {chunk.map((course) => (
                    <Grid item xs={12} sm={6} md={3} key={course._id}>
                      <CourseCard course={course} 
                      isAdmin={isAdmin} 
                      isOwned={ownedCourseIds.includes(course._id)}
                      onDelete={handleDeleteCourse}  />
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
              sx={{
                mt: 2,
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}
              nextButton={
                <IconButton
                  onClick={handleNext}
                  disabled={activeStep === courseChunks.length - 1}
                >
                  <KeyboardArrowRight />
                </IconButton>
              }
              backButton={
                <IconButton
                  onClick={handleBack}
                  disabled={activeStep === 0}
                >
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

export default Courses;
