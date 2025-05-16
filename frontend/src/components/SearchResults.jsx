import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Box, Typography, Grid } from '@mui/material';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseCard from '../components/CourseCard'; 

const SearchResults = () => {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [ownedCourseIds, setOwnedCourseIds] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const setup = async () => {
      try {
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

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get(`http://localhost:5002/courses/search?query=${query}`);
        setResults(res.data);
      } catch (error) {
        console.error('Failed to fetch search results:', error);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchResults();
    }
  }, [query]);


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

  return (
    <>
      <Navbar />
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" mb={3}>
          Search Results for "{query}"
        </Typography>

        {loading ? (
          <Typography>Loading...</Typography>
        ) : results.length === 0 ? (
          <Typography>No courses found.</Typography>
        ) : (
          <Grid container spacing={3}>
            {results.map((course) => (
              <Grid item xs={12} sm={6} md={3} key={course._id}>
                <CourseCard course={course} 
                isAdmin={isAdmin}
                isOwned={ownedCourseIds.includes(course._id)}
                onDelete={handleDeleteCourse}
                /> 
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
      <Footer />
    </>
  );
};

export default SearchResults;
