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
              <Grid item xs={12} sm={6} md={4} key={course._id}>
                <CourseCard course={course} isAdmin={false} /> {/* ✅ Reusing your CourseCard */}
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
