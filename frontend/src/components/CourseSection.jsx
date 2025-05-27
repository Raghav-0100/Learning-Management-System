import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
  CircularProgress,
} from "@mui/material";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import SwipeableViews from "react-swipeable-views";
import CourseCard from "./CourseCard.jsx";
import axios from "axios";
import { useTranslation } from "react-i18next";

const CourseSection = () => {
  const navigate = useNavigate();
  const {t,i18n}=useTranslation();
  const [category, setCategory] = useState("");
  const [allCourses, setAllCourses] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [ownedCourseIds, setOwnedCourseIds] = useState([]);
  const [loading, setLoading] = useState(true);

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
      } finally {
        setLoading(false);
      }
    };
    setup();
  }, [token]);

  const handleTabChange = (e, newValue) => {
    setCategory(newValue);
    setActiveStep(0);
  };

  const handleNext = () => setActiveStep(prev => prev + 1);
  const handleBack = () => setActiveStep(prev => prev - 1);

  const handleDeleteCourse = async (courseId) => {
    try {
      await axios.delete(
        `http://localhost:5002/courses/delete/${courseId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      const res = await axios.get("http://localhost:5002/courses/all");
      const grouped = res.data.reduce((acc, course) => {
        const cat = course.category || "Uncategorized";
        acc[cat] = acc[cat] || [];
        acc[cat].push(course);
        return acc;
      }, {});
      setAllCourses(grouped);

      if (!grouped[category]?.length) {
        setCategory(Object.keys(grouped)[0] || "");
      }
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };

  const chunkCourses = (courses, size) => {
    const chunks = [];
    for (let i = 0; i < courses.length; i += size) {
      chunks.push(courses.slice(i, i + size));
    }
    return chunks;
  };

  if (loading) {
    return (
      <Box textAlign="center" mt={8}>
        <CircularProgress />
      </Box>
    );
  }

  const categories = Object.keys(allCourses);
  const courseChunks = chunkCourses(allCourses[category] || [], 4);

  return (
    <Container sx={{ mt: 8, fontFamily: "Inter, sans-serif" }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
        {t('A broad selection of courses')}
      </Typography>

      <Tabs
        value={category}
        onChange={handleTabChange}
        sx={{ mb: 4, textTransform: "none" }}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
      >
        {categories.map(cat => (
          <Tab key={cat} label= {t(`CourseSection.${cat}`)} value={cat} sx={{ textTransform: "none" }} />
       ))}
      </Tabs>

      <Paper sx={{ p: 4, mb: 4, border: "1px solid #d1d7dc" }}>
        <Typography variant="h5" gutterBottom sx={{mb:2}}>
          {t('Explore')} {category} {t('Courses')}
        </Typography>

        <SwipeableViews
          index={activeStep}
          onChangeIndex={setActiveStep}
          enableMouseEvents
        >
          {courseChunks.map((chunk, idx) => (
            <Grid container spacing={2} key={idx}>
              {chunk.map(course => (
                <Grid item xs={12} sm={6} md={3} key={course._id}>
                  <CourseCard
                    course={course}
                    isAdmin={isAdmin}
                    isOwned={ownedCourseIds.includes(course._id)}
                    onDelete={handleDeleteCourse}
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
          nextButton={
            <IconButton
              onClick={handleNext}
              disabled={activeStep >= courseChunks.length - 1}
            >
              <KeyboardArrowRight />
            </IconButton>
          }
          backButton={
            <IconButton onClick={handleBack} disabled={activeStep === 0}>
              <KeyboardArrowLeft />
            </IconButton>
          }
        />
      </Paper>
    </Container>
  );
};

export default CourseSection;
