import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Button, Grid, Card, CardMedia, CardContent, Divider,
  List, ListItem, ListItemIcon, ListItemText, Paper, Stack
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import Navbar from '../Navbar';
import Footer from '../Footer';
import axios from 'axios';
import { useCart } from '../CartContext.jsx';

const CoursePage = () => {
  const { courseId } = useParams(); 
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ownedCourseIds, setOwnedCourseIds] = useState(false);
    const { addToCart, cartItems } = useCart();
  

  const token = localStorage.getItem("token");
   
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

        const ownedRes = await axios.get(
          "http://localhost:5002/user/owned-courses",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const ownedIds = ownedRes.data.ownedCourses.map(c => c._id);
        const isOwned = ownedIds.includes(courseId);
        setOwnedCourseIds(isOwned);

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

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await addToCart(course);
    } catch (err) {
      console.error("Cart Error:", err);
    }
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
   
        <Grid container spacing={4} alignItems="flex-start" >
          {/* LEFT SIDE */}
          <Grid item xs={12} md={8}>
          <Box sx={{ p: { xs: 2, md: 6,top:0 },fontFamily: 'Inter, sans-serif' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold'}}>
          {course.title}
        </Typography>

        <Typography variant="subtitle1" sx={{ mt: 1, color: '#334155' }}>
          {course.subtitle}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          Created by {course.instructor}
        </Typography>
</Box>
            <Box sx={{ display: 'flex', alignItems: 'center',mb:2 }}>
              <StarIcon sx={{ color: '#facc15',ml:5 }} />
              <Typography variant="h6" sx={{ml:1}}>{course.rating || 0}</Typography>
            </Box>

            <Paper variant="outlined" sx={{ mt: 4, p: 3 ,ml:5}}>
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
          <Grid item xs={12} md={4}  sx={{mt:7}}>
            <Box sx={{ position: 'sticky', top: 5,mr:5,mb:5 }}>
              <Card sx={{ borderRadius: 2, overflow: 'hidden', mt: 1 }}>
                <CardMedia
                  component="img"
                  height="250"
                  image={`http://localhost:5002${course.image}`}
                  alt={course.title}
                />
                <CardContent>
              {ownedCourseIds?(
                  <Button
                    fullWidth
                    variant="contained"
                    color="secondary"
                    sx={{ backgroundColor: '#6d28d2', textTransform: 'none',fontWeight:'bold'}}
                    onClick={handleGoToCourse}
                  >
                    Go to course
                  </Button>):(
                      <Button
                      fullWidth
                      variant="outlined"
                      sx={{backgroundColor: '#6d28d2', color:'white',textTransform: 'none',fontWeight:'bold' }}
                      onClick={handleAddToCart}
                    >
                       Buy Now
                      </Button>
                  )
                  }
       <Typography textAlign={'center'} sx={{ fontSize: '0.7rem',mt:1}} color="text.secondary">30-Day Money-Back Guarantee </Typography>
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
      <Footer />
    </div>
  );
};

export default CoursePage;
