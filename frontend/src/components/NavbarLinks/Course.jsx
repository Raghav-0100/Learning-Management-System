import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Button, Grid, Card, CardMedia, CardContent, Divider,
  List, ListItem, ListItemIcon, ListItemText, Paper, Stack
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import Navbar from '../Navbar';
import Footer from '../Footer';
import axios from 'axios';

const CoursePage = () => {
  const { courseId } = useParams(); 
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(`http://localhost:5002/courses/all1/${courseId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        console.log("Fetched course data:", response.data);
        setCourse(response.data);
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setLoading(false);
      }
    };

    if (courseId) fetchCourse();
  }, [courseId]);

  const handleGoToCourse = () => {
    navigate(`/gotocourse/${courseId}`);
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6">Loading course...</Typography>
        </Box>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div>
        <Navbar />
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6">Course not found</Typography>
        </Box>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <Box sx={{ p: { xs: 2, md: 6 }, bgcolor: '#fff', fontFamily: 'Inter, sans-serif' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
          {course.title}
        </Typography>

        <Typography variant="subtitle1" sx={{ mt: 1, color: '#334155' }}>
          {course.subtitle}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          Created by {course.instructor}
        </Typography>

        <Grid container spacing={4} alignItems="flex-start" sx={{ mt: 4 }}>
          {/* LEFT SIDE */}
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <StarIcon sx={{ color: '#facc15' }} />
              <Typography variant="h6">{course.rating || 0}</Typography>
              <PeopleAltIcon />
              <Typography variant="body2" color="#64748b">{course.learners || 0} learners</Typography>
            </Box>

            <Paper variant="outlined" sx={{ mt: 4, p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                What you'll learn
              </Typography>
              <Grid container spacing={1}>
                {course.whatYouWillLearn.map((item, i) => (
                  <Grid item xs={12} sm={6} key={i}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                      <CheckCircleIcon sx={{ color: '#22c55e', mt: 0.5 }} fontSize="small" />
                      <Typography variant="body2">{item}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'sticky', top: 80 }}>
              <Card sx={{ borderRadius: 2, overflow: 'hidden', mt: 1 }}>
                <CardMedia
                  component="img"
                  height="250"
                  image={`http://localhost:5002${course.image}`}
                  alt={course.title}
                />
                <CardContent>
                  <Button
                    fullWidth
                    variant="contained"
                    color="secondary"
                    sx={{ backgroundColor: '#9333ea', textTransform: 'none' }}
                    onClick={handleGoToCourse}
                  >
                    Go to course
                  </Button>

                  <Divider sx={{ my: 2 }} />

                  <Typography variant="subtitle2" sx={{ mb: 1 }}>This course includes:</Typography>
                  <List dense>
                    {course.courseIncludes.map((item, idx) => (
                      <ListItem key={idx} sx={{ py: 0 }}>
                        <ListItemIcon>
                          <CheckCircleIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText primaryTypographyProps={{ variant: 'body2' }} primary={item} />
                      </ListItem>
                    ))}
                  </List>

                  <Divider sx={{ my: 2 }} />

                  <Stack direction="row" spacing={2}>
                    <Typography variant="body2" sx={{ textDecoration: 'underline', cursor: 'pointer' }}>
                      Share
                    </Typography>
                    <Typography variant="body2" sx={{ textDecoration: 'underline', cursor: 'pointer' }}>
                      Gift this course
                    </Typography>
                    <Typography variant="body2" sx={{ textDecoration: 'underline', cursor: 'pointer' }}>
                      Apply Coupon
                    </Typography>
                  </Stack>

                  <Paper variant="outlined" sx={{ mt: 3, p: 2, textAlign: 'center' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      Training 5 or more people?
                    </Typography>
                    <Typography variant="caption">
                      Get your team access to 27,000+ top Udemy courses anytime, anywhere.
                    </Typography>
                    <Button fullWidth variant="outlined" sx={{ mt: 1 }}>
                      Try Udemy Business
                    </Button>
                  </Paper>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <Footer />
    </div>
  );
};

export default CoursePage;
