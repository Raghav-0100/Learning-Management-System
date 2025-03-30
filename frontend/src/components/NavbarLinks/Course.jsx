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
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import InfoIcon from '@mui/icons-material/Info';
import StarIcon from '@mui/icons-material/Star';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import TranslateIcon from '@mui/icons-material/Translate';
import GotoCourse from './GotoCourse';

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
    <Box sx={{ p: { xs: 2, md: 6 }, bgcolor: '#fff' }}>
      {/* Top Section */}
      <Typography variant="body2" sx={{ color: '#64748b' }}>
        Development &gt; Programming Languages &gt; Python
      </Typography>

      <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 }}>
        100 Days of Code: The Complete Python Pro Bootcamp
      </Typography>

      <Typography variant="subtitle1" sx={{ mt: 1, color: '#334155' }}>
        Master Python by building 100 projects in 100 days. Learn data science, automation, build websites, games and apps!
      </Typography>

      <Chip label="Bestseller" sx={{ mt: 2, bgcolor: '#dbeafe', color: '#1e3a8a', fontWeight: 500 }} />

      <Typography variant="body2" sx={{ mt: 1 }}>
        Created by <span style={{ color: '#2563eb', textDecoration: 'underline' }}>Dr. Angela Yu</span>
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, gap: 2 }}>
        <CalendarTodayIcon fontSize="small" />
        <Typography variant="body2">Last updated 02/2025</Typography>
        <TranslateIcon fontSize="small" />
        <Typography variant="body2">English, Arabic [Auto], 27 more</Typography>
      </Box>

      {/* Main Grid */}
      <Grid container spacing={4} alignItems="flex-start" sx={{ mt: 4 }}>
        {/* Left */}
        <Grid item xs={12} md={8}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <StarIcon sx={{ color: '#facc15' }} />
            <Typography variant="h6">4.7</Typography>
            <Typography variant="body2" color="#64748b">3,60,419 ratings</Typography>
            <PeopleAltIcon />
            <Typography variant="body2" color="#64748b">15,40,693 learners</Typography>
          </Box>

          {/* What You'll Learn */}
          <Paper variant="outlined" sx={{ mt: 4, p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              What you'll learn
            </Typography>
            <Grid container spacing={1}>
              {whatYouWillLearn.map((item, i) => (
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

        {/* Right */}
        <Grid item xs={12} md={4}>
          <Box sx={{ position: 'sticky', top: 20 }}>
            <Card sx={{ borderRadius: 2, overflow: 'hidden', mb: 5 }}>
              <CardMedia
                component="img"
                height="250"
                image="https://img-c.udemycdn.com/course/480x270/2776760_f176_10.jpg"
                alt="Course Preview"
              />
              <CardContent>
                <Button fullWidth variant="contained" sx={{ mb: 2 }}>
                  <PlayCircleOutlineIcon sx={{ mr: 1 }} />
                  Preview this course
                </Button>

                <Button
                  fullWidth
                  variant="contained"
                  color="secondary"
                  sx={{ backgroundColor: '#9333ea' }}
                  onClick={handleGoToCourse}
                >
                  Go to course
                </Button>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" sx={{ mb: 1 }}>This course includes:</Typography>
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

      {/* Requirements */}
      <Paper variant="outlined" sx={{ mt: 6, p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
          Requirements
        </Typography>
        <List>
          {requirements.map((req, index) => (
            <ListItem key={index} disablePadding>
              <ListItemIcon sx={{ minWidth: 32 }}>
                <CheckCircleIcon sx={{ color: '#16a34a' }} fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={req} primaryTypographyProps={{ variant: 'body2' }} />
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* Description */}
      <Paper variant="outlined" sx={{ mt: 6, p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
          Description
        </Typography>
        <Typography variant="body2" sx={{ color: '#334155', mb: 2 }}>
          Welcome to the 100 Days of Code – The Complete Python Pro Bootcamp, <strong>the only course you need</strong> to learn to code with Python. With over 500,000 <strong>5 STAR reviews</strong> and a 4.8 average, my courses are some of the <strong>HIGHEST RATED</strong> courses in the history of Udemy!
        </Typography>
        <Typography variant="body2" sx={{ color: '#334155', mb: 2 }}>
          <strong>100 days, 1 hour per day, learn to build 1 project per day, this is how you master Python.</strong>
        </Typography>
        <Typography variant="body2" sx={{ color: '#334155', mb: 2 }}>
          At 60+ hours, this Python course is without a doubt the <strong>most comprehensive</strong> Python course available anywhere online. Even if you have <strong>zero</strong> programming experience, this course will take you from <strong>beginner to professional.</strong> Here's why:
        </Typography>
        <List>
          <ListItem>
            <ListItemIcon><CheckCircleIcon fontSize="small" sx={{ color: '#16a34a' }} /></ListItemIcon>
            <ListItemText primary="The course is taught by the lead instructor at the App Brewery, London’s best in-person programming Bootcamp." />
          </ListItem>
          <ListItem>
            <ListItemIcon><CheckCircleIcon fontSize="small" sx={{ color: '#16a34a' }} /></ListItemIcon>
            <ListItemText primary="You'll learn the latest tools used at companies like Apple, Google, and Netflix." />
          </ListItem>
          <ListItem>
            <ListItemIcon><CheckCircleIcon fontSize="small" sx={{ color: '#16a34a' }} /></ListItemIcon>
            <ListItemText primary="Includes animated videos and real-world projects like a blog site and job application tool." />
          </ListItem>
          <ListItem>
            <ListItemIcon><CheckCircleIcon fontSize="small" sx={{ color: '#16a34a' }} /></ListItemIcon>
            <ListItemText primary="The curriculum is developed over 2 years with thorough student testing and feedback." />
          </ListItem>
          <ListItem>
            <ListItemIcon><CheckCircleIcon fontSize="small" sx={{ color: '#16a34a' }} /></ListItemIcon>
            <ListItemText primary="600,000+ students have changed their lives by learning from this course." />
          </ListItem>
        </List>
      </Paper>
    </Box>
  );
};

export default Course;
