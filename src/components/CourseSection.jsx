import React, { useState } from "react";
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

const topCoursesPython= [
  {
    id: 1,
    title: "100 Days of Code: Python",
    instructor: "Dr. Angela Yu",
    rating: 4.7,
    ratingCount: 241563,
    price: 84.99,
    image: "https://img-c.udemycdn.com/course/240x135/2776760_f176_10.jpg",
  }
];


const topCoursesExcel= [
  {
    id: 1,
    title: "The Complete Excel Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.8,
    ratingCount: 185634,
    price: 89.99,
    image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
  }
];


const topCoursesWebdev= [
  {
    id: 1,
    title: "The Complete Web Dev Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.8,
    ratingCount: 185634,
    price: 89.99,
    image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
  }
];


const topCoursesJavascrpit= [
  {
    id: 1,
    title: "The Complete Javascipt Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.8,
    ratingCount: 185634,
    price: 89.99,
    image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
  }
];


const topCoursesDataSci= [
  {
    id: 1,
    title: "The Complete Data Science Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.8,
    ratingCount: 185634,
    price: 89.99,
    image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
  }
];


const topCoursesAWS= [
  {
    id: 1,
    title: "The Complete AWS Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.8,
    ratingCount: 185634,
    price: 89.99,
    image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
  }
];


const topCoursesDraw= [
  {
    id: 1,
    title: "The Complete Drawing Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.8,
    ratingCount: 185634,
    price: 89.99,
    image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
  }
];



const ITEMS_PER_SLIDE = 4; 

const CourseSection = () => {
  const [categoryTab, setCategoryTab] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const maxSteps = Math.ceil(topCoursesPython.length / ITEMS_PER_SLIDE);

  const handleNext = () => {
    if (activeStep < maxSteps - 1) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((prevStep) => prevStep - 1);
    }
  };

  return (
    <Container sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
        A broad selection of courses
      </Typography>
      <Typography variant="h6" sx={{ color: "#1c1d1f", mb: 4 }}>
        Choose from over 210,000 online video courses with new additions published every month
      </Typography>

      <Tabs
        value={categoryTab}
        onChange={(e, newValue) => setCategoryTab(newValue)}
        sx={{
          mb: 4,
          "& .MuiTab-root": {
            textTransform: "none",
            fontSize: "1.1rem",
            fontWeight: "bold",
            color: "#1c1d1f",
          },
        }}
      >
        <Tab label="Python" />
        <Tab label="Excel" />
        <Tab label="Web Development" />
        <Tab label="JavaScript" />
        <Tab label="Data Science" />
        <Tab label="AWS Certification" />
        <Tab label="Drawing" />
      </Tabs>

      <Paper sx={{ p: 4, mb: 4, border: "1px solid #d1d7dc" }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
          Expand your career opportunities with Python
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 800, mb: 3 }}>
          Take one of Udemy's range of Python courses and learn how to code using this incredibly useful programming language.
        </Typography>
        <Button
          variant="outlined"
          sx={{
            color: "#1c1d1f",
            borderColor: "#1c1d1f",
            "&:hover": {
              borderColor: "#000",
              backgroundColor: "rgba(0,0,0,0.04)",
            },
          }}
        >
          Explore Python
        </Button>

      
        <Box sx={{ position: "relative", mt: 3 }}>
          <SwipeableViews index={activeStep} onChangeIndex={setActiveStep} enableMouseEvents>
            {Array.from({ length: maxSteps }).map((_, index) => (
              <Box key={index} sx={{ display: "flex", justifyContent: "center", px: 2 }}>
                <Grid container spacing={2}>
                  {topCoursesPython
                    .slice(index * ITEMS_PER_SLIDE, index * ITEMS_PER_SLIDE + ITEMS_PER_SLIDE)
                    .map((course) => (
                      <Grid item xs={12} sm={6} md={3} key={course.id}>
                        <CourseCard course={course} />
                      </Grid>
                    ))}
                </Grid>
              </Box>
            ))}
          </SwipeableViews>

          <MobileStepper
            variant="dots"
            steps={maxSteps}
            position="static"
            activeStep={activeStep}
            sx={{ mt: 2, display: "flex", justifyContent: "center", alignItems: "center" }}
            nextButton={
              <IconButton onClick={handleNext} disabled={activeStep === maxSteps - 1}>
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
    </Container>
  );
};

export default CourseSection;
