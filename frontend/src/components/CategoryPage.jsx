import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box, Typography, Grid, Card, CardContent, CardActions, Button
} from '@mui/material';
import axios from 'axios';

function CategoryPage() {
  const { category } = useParams();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCategoryCourses();
  }, [category]);

  const fetchCategoryCourses = async () => {
    try {
      const res = await axios.get(`http://localhost:5002//category/all/${category}`);
      setCourses(res.data);
    } catch (error) {
      console.error("Error fetching category courses:", error);
      setCourses([]);
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {category} Courses
      </Typography>
      <Grid container spacing={2}>
        {courses.map(course => (
          <Grid item xs={12} sm={6} md={4} key={course._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{course.title}</Typography>
                <Typography>Instructor: {course.instructor}</Typography>
                <Typography>Rating: {course.rating}</Typography>
                <Typography>Price: ₹{course.price}</Typography>
              </CardContent>
              <CardActions>
                <Button color="error">Delete</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default CategoryPage;
