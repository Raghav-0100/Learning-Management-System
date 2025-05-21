import React, { useState, useEffect } from "react";
import axios from "axios";
import { Box, Typography, Paper, CircularProgress } from "@mui/material";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CourseCard1 from "./CourseCard1.jsx";
import { useTranslation } from "react-i18next";

const AllCourses = () => {
  const [courses, setCourses] = useState(null);
  const {t,i18n}=useTranslation();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOwned = async () => {
      const { data } = await axios.get(
        "http://localhost:5002/user/owned-courses",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCourses(data.ownedCourses);
    };
    fetchOwned();
  }, [token]);

  if (courses === null) {
    return (
      <>
              <Box textAlign="center" mt={8}>
          <CircularProgress />
        </Box>
      </>
    );
  }

  return (
        <Box display="flex" flexWrap="wrap" gap={5} sx={{mt:8,mb:10,ml:5}}>
          {courses.length === 0
            ? <Typography>No courses purchased yet.</Typography>
            : courses.map(course => (
                <CourseCard1
                  key={course._id}
                  course={course}
                  isOwned={true}           
                  isAdmin={false}
                  onDelete={null}
                />
              ))
          }
        </Box>
     
  );
};

export default AllCourses;
