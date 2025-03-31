import React from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import TranslateIcon from '@mui/icons-material/Translate';
import GotoCourse from './GotoCourse';
import Footer from '../Footer';
import Navbar from '../Navbar';

const whatYouWillLearn = [
  "You will master the Python programming language by building 100 unique projects over 100 days.",
  "You will be able to program in Python professionally",
  "Create a portfolio of 100 Python projects to apply for developer jobs",
  "Be able to use Python for data science and machine learning",
  "Build GUIs and Desktop applications with Python",
  "You will learn automation, game, app and web development, data science and machine learning all using Python.",
  "You will learn Selenium, BeautifulSoup, Request, Flask, Pandas, NumPy, Scikit Learn, Plotly, and Matplotlib.",
  "Be able to build fully fledged websites and web apps with Python",
  "Build games like Blackjack, Pong and Snake using Python"
];

const courseIncludes = [
  "52 hours on-demand video",
  "23 coding exercises",
  "Assignments",
  "225 articles",
  "162 downloadable resources",
  "Access on mobile and TV",
  "Full lifetime access",
  "Certificate of completion"
];

const requirements = [
  "No programming experience needed - I'll teach you everything you need to know",
  "A Mac or PC computer with access to the internet",
  "No paid software required - I'll teach you how to use PyCharm, Jupyter Notebooks and Google Colab",
  "I'll walk you through, step-by-step how to get all the software installed and set up"
];

const Course = () => {
  const navigate = useNavigate();

  const handleGoToCourse = () => {
    navigate('/gotocourse');
  };

  return (
    <div>
      <Navbar/>
    <Box sx={{ p: { xs: 2, md: 6 }, bgcolor: '#fff' ,fontFamily:'Inter,san-serif'}}>
    
      <Typography variant="body2" sx={{ color: '#64748b' ,fontFamily:'Inter,san-serif'}}>
        Development &gt; Programming Languages &gt; Python
      </Typography>

      <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 ,fontFamily:'Inter,san-serif'}}>
        100 Days of Code: The Complete Python Pro Bootcamp
      </Typography>

      <Typography variant="subtitle1" sx={{ mt: 1, color: '#334155' ,fontFamily:'Inter,san-serif'}}>
        Master Python by building 100 projects in 100 days. Learn data science, automation, build websites, games and apps!
      </Typography>


      <Typography variant="body2" sx={{ mt: 1 ,fontFamily:'Inter,san-serif'}}>
        Created by Dr. Angela Yu
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, gap: 2 ,fontFamily:'Inter,san-serif'}}>
        <CalendarTodayIcon fontSize="small" />
        <Typography variant="body2" sx={{fontFamily:'Inter,san-serif'}}>Last updated 02/2025</Typography>
        <TranslateIcon fontSize="small" />
        <Typography variant="body2" sx={{fontFamily:'Inter,san-serif'}}>English, Arabic 27 more</Typography>
      </Box>

      <Grid container spacing={4} alignItems="flex-start" sx={{ mt: 4,fontFamily:'Inter,san-serif'}}>
      
        <Grid item xs={12} md={8}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 ,fontFamily:'Inter,san-serif'}}>
            <StarIcon sx={{ color: '#facc15' }} />
            <Typography variant="h6">4.7</Typography>
            <Typography variant="body2" color="#64748b">3,60,419 ratings</Typography>
            <PeopleAltIcon />
            <Typography variant="body2" color="#64748b">15,40,693 learners</Typography>
          </Box>

 
          <Paper variant="outlined" sx={{ mt: 4, p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 ,fontFamily:'Inter,san-serif'}}>
              What you'll learn
            </Typography>
            <Grid container spacing={1}>
              {whatYouWillLearn.map((item, i) => (
                <Grid item xs={12} sm={6} key={i}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 ,fontFamily:'Inter,san-serif'}}>
                    <CheckCircleIcon sx={{ color: '#22c55e', mt: 0.5 }} fontSize="small" />
                    <Typography variant="body2">{item}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper> 
        </Grid>

        <Grid item xs={12} md={4}>
          <Box sx={{ position: 'sticky', top: 20 ,fontFamily:'Inter,san-serif'}}>
            <Card sx={{ borderRadius: 2, overflow: 'hidden', mb: 5 }}>
              <CardMedia
                component="img"
                height="250"
                image="https://img-c.udemycdn.com/course/480x270/2776760_f176_10.jpg"
                alt="Course Preview"
              />
              <CardContent>


                <Button
                  fullWidth
                  variant="contained"
                  color="secondary"
                  sx={{ backgroundColor: '#9333ea',fontFamily:'Inter,san-serif' }}
                  onClick={handleGoToCourse}
                >
                  Go to course
                </Button>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" sx={{ mb: 1,fontFamily:'Inter,san-serif' }}>This course includes:</Typography>
                <List dense>
                  {courseIncludes.map((item, idx) => (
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
                  <Typography variant="body2" sx={{ textDecoration: 'underline', cursor: 'pointer',fontFamily:'Inter,san-serif' }}>
                    Share
                  </Typography>
                  <Typography variant="body2" sx={{ textDecoration: 'underline', cursor: 'pointer',fontFamily:'Inter,san-serif' }}>
                    Gift this course
                  </Typography>
                  <Typography variant="body2" sx={{ textDecoration: 'underline', cursor: 'pointer' }}>
                    Apply Coupon
                  </Typography>
                </Stack>

                <Paper variant="outlined" sx={{ mt: 3, p: 2, textAlign: 'center',fontFamily:'Inter,san-serif' }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold',fontFamily:'Inter,san-serif' }}>
                    Training 5 or more people?
                  </Typography>
                  <Typography variant="caption" sx={{fontFamily:'Inter,san-serif'}}>
                    Get your team access to 27,000+ top Udemy courses anytime, anywhere.
                  </Typography>
                  <Button fullWidth variant="outlined" sx={{ mt: 1 ,fontFamily:'Inter,san-serif'}}>
                    Try Udemy Business
                  </Button>
                </Paper>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </Box>
     <Footer/>
    </div>
  );
};

export default Course;
