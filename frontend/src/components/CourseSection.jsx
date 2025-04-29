import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
  Button,
  Box,
  MobileStepper,
  IconButton,
  Grid,
} from "@mui/material";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import SwipeableViews from "react-swipeable-views";
import CourseCard from "./CourseCard.jsx";
import axios from "axios";

const CourseSection = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState("Marketing");
  const [allCourses, setAllCourses] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetchCourses();
    checkAdminStatus();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5002/courses/all");
      const courses = res.data;

      const grouped = courses.reduce((acc, course) => {
        const cat = course.category || "Uncategorized";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(course);
        return acc;
      }, {});
      
      setAllCourses(grouped);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  const handleNext = () => {
    if (activeStep < (allCourses[category]?.length || 0) / 4 - 1) {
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

  const checkAdminStatus = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.role === true) {
      setIsAdmin(true);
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
      fetchCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };


  const courseChunks = chunkCourses(allCourses[category] || [], 4);

  return (
    <Container sx={{ mt: 8, fontFamily: "Inter, sans-serif" }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", fontFamily: 'Georgia, Times New Roman, Times, serif'}}
      >
        A broad selection of courses
      </Typography>

      <Tabs
        value={category}
        onChange={(e, newValue) => {
          setCategory(newValue);
          setActiveStep(0);
        }}
        sx={{ mb: 4, fontFamily: "Inter, sans-serif" }}
      >
        {Object.keys(allCourses).map((courseCat, index) => (
          <Tab
            key={index}
            label={courseCat}
            value={courseCat}
            sx={{ fontFamily: "Inter, sans-serif", textTransform: "none" }}
          />
        ))}
      </Tabs>

      <Paper
        sx={{
          p: 4,
          mb: 4,
          border: "1px solid #d1d7dc",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: "bold", fontFamily: 'Georgia, Times New Roman, Times, serif' }}
        >
          Explore {category} Courses
        </Typography>

        <Box sx={{ position: "relative", mt: 3 }}>
          <SwipeableViews
            index={activeStep}
            onChangeIndex={setActiveStep}
            enableMouseEvents
          >
            {courseChunks.map((chunk, index) => (
              <Grid container spacing={2} key={index}>
                {chunk.map((course) => (
                  <Grid item xs={12} sm={6} md={3} key={course._id}>
                    <CourseCard
                      course={course}
                      isAdmin={isAdmin} onDelete={handleDeleteCourse} 
                      onClick={() => handleCourseClick(course._id)}
                    />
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
              alignItems: "center",
              fontFamily: "Inter, sans-serif",
            }}
            nextButton={
              <IconButton
                onClick={handleNext}
                disabled={activeStep >= courseChunks.length - 1}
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
    </Container>
  );
};

export default CourseSection;

