import React, { useState } from "react";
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
import Course from "./NavbarLinks/Course.jsx";
import Footer from "./Footer.jsx";

const courseCategories = {
  "Python": [
    {
      id: 1,
      title: "100 Days of Code: Python",
      instructor: "Dr. Angela Yu",
      rating: 4.7,
      ratingCount: 241563,
      price: 84.99,
      image: "https://img-c.udemycdn.com/course/240x135/2776760_f176_10.jpg",
    },
    {
      id: 2,
      title: "100 Days of Code: Python",
      instructor: "Dr. Angela Yu",
      rating: 4.7,
      ratingCount: 241563,
      price: 84.99,
      image: "https://img-c.udemycdn.com/course/240x135/2776760_f176_10.jpg",
    },
    {
      id: 3,
      title: "100 Days of Code: Python",
      instructor: "Dr. Angela Yu",
      rating: 4.7,
      ratingCount: 241563,
      price: 84.99,
      image: "https://img-c.udemycdn.com/course/240x135/2776760_f176_10.jpg",
    },
  ],
  "Excel": [
    {
      id: 4,
      title: "The Complete Excel Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.8,
      ratingCount: 185634,
      price: 89.99,
      image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
    },
  ],
  "Web Development": [
    {
      id: 5,
      title: "The Complete Web Dev Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.8,
      ratingCount: 185634,
      price: 89.99,
      image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
    },
  ],
  "JavaScript": [
    {
      id: 6,
      title: "The Complete JavaScript Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.8,
      ratingCount: 185634,
      price: 89.99,
      image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
    },
  ],
  "Data Science": [
    {
      id: 7,
      title: "The Complete Data Science Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.8,
      ratingCount: 185634,
      price: 89.99,
      image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
    },
  ],
  "AWS Certification": [
    {
      id: 8,
      title: "The Complete AWS Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.8,
      ratingCount: 185634,
      price: 89.99,
      image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
    },
  ],
  "Drawing": [
    {
      id: 9,
      title: "The Complete Drawing Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.8,
      ratingCount: 185634,
      price: 89.99,
      image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
    },
  ],
};

const CourseSection = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState("Python");
  const [activeStep, setActiveStep] = useState(0);

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  const handleNext = () => {
    if (activeStep < courseCategories[category].length - 1) {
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

  const courseChunks = chunkCourses(courseCategories[category], 4);

  return (
    <Container sx={{ mt: 8, fontFamily: "Inter, sans-serif" }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", fontFamily: "Inter, sans-serif" }}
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
        {Object.keys(courseCategories).map((course, index) => (
          <Tab
            key={index}
            label={course}
            value={course}
            sx={{ fontFamily: "Inter, sans-serif" }}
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
          variant="h5"
          gutterBottom
          sx={{ fontWeight: "bold", fontFamily: "Inter, sans-serif" }}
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
                  <Grid item xs={12} sm={6} md={3} key={course.id}>
                    <CourseCard
                      course={course}
                      onClick={() => handleCourseClick(course.id)}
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
                disabled={activeStep === courseCategories[category].length - 1}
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
