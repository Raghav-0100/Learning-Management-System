// import React , {useState}from 'react'
// import Navbar from './Navbar.jsx'
// import NewNavbar from './NavbarLinks/NewNavbar.jsx'
// import {
//   Container,
//   Typography,
//   Tabs,
//   Tab,
//   Paper,
//   Button,
//   Box,
//   MobileStepper,
//   IconButton,
//   Grid,
// } from "@mui/material";
// import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
// import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
// import SwipeableViews from "react-swipeable-views";
// import CourseCard from "./CourseCard.jsx";
// import Instructors from "./NavbarLinks/Instructors.jsx";
// import Footer from './Footer.jsx';

// const courseCategories = {
//   "Most popular": [
//     {
//       id: 1,
//       title: "100 Days of Code: Python",
//       instructor: "Dr. Angela Yu",
//       rating: 4.7,
//       ratingCount: 241563,
//       price: 84.99,
//       image: "https://img-c.udemycdn.com/course/240x135/2776760_f176_10.jpg",
//     }
//   ],
//   "New": [
//     {
//       id: 1,
//       title: "The Complete Excel Bootcamp",
//       instructor: "Dr. Angela Yu",
//       rating: 4.8,
//       ratingCount: 185634,
//       price: 89.99,
//       image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
//     },
//   ],
//   "Trending": [
//     {
//       id: 1,
//       title: "The Complete Web Dev Bootcamp",
//       instructor: "Dr. Angela Yu",
//       rating: 4.8,
//       ratingCount: 185634,
//       price: 89.99,
//       image: "https://img-c.udemycdn.com/course/240x135/1565838_e54e_16.jpg",
//     },
//   ],
// };


// const instructors = [
//   {
//     name: "Jonas Schmedtmann",
//     subject: "JavaScript, React JS",
//     rating: 4.7,
//     students: "21,19,700",
//     courses: 7,
//     image: "https://img-c.udemycdn.com/user/200_H/7799204_2091_6.jpg"
//   },
//   {
//     name: "Maximilian Schwarzmüller",
//     subject: "Angular, Next.js",
//     rating: 4.6,
//     students: "32,81,264",
//     courses: 63,
//     image: "https://img-c.udemycdn.com/user/200_H/13952972_151f_14.jpg"
//   },
//   {
//     name: "Academind by Maximilian Schwarzmüller",
//     subject: "Docker, Django",
//     rating: 4.6,
//     students: "32,43,848",
//     courses: 48,
//     image: "https://img-c.udemycdn.com/user/200_H/13952972_151f_14.jpg"
//   },
//   {
//     name: "Stephen Grider",
//     subject: "React JS, Node.Js",
//     rating: 4.6,
//     students: "15,01,613",
//     courses: 37,
//     image: "https://img-c.udemycdn.com/user/200_H/5487312_d44d_13.jpg"
//   }
// ];



// function Design() {
//   const [category, setCategory] = useState("Most popular");
//   const [activeStep, setActiveStep] = useState(0);

//   const handleNext = () => {
//     if (activeStep < courseCategories[category].length - 1) {
//       setActiveStep((prevStep) => prevStep + 1);
//     }
//   };

//   const handleBack = () => {
//     if (activeStep > 0) {
//       setActiveStep((prevStep) => prevStep - 1);
//     }
//   };

//   const chunkCourses = (courses, size) => {
//     const chunks = [];
//     for (let i = 0; i < courses.length; i += size) {
//       chunks.push(courses.slice(i, i + size));
//     }
//     return chunks;
//   };
  
//   const courseChunks = chunkCourses(courseCategories[category], 4);
  

//   return (
//     <div>
// <Navbar/>
//     <NewNavbar/>
//     <Container sx={{ mt: 8 }}>
//       <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
//      Design Courses
//       </Typography>
//       <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
//       Courses to get you started
//       </Typography>
//       <Typography variant="h6" gutterBottom >
//       Explore courses from experienced, real-world experts.
//       </Typography>

      
    
//       <Tabs
//         value={category}
//         onChange={(e, newValue) => {
//           setCategory(newValue);
//           setActiveStep(0); 
//         }}
//         sx={{ mb: 4 }}
//       >
//         {Object.keys(courseCategories).map((course, index) => (
//           <Tab key={index} label={course} value={course} />
//         ))}
//       </Tabs>

//       <Paper sx={{ p: 4, mb: 4, border: "1px solid #d1d7dc" }}>
//         <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
//           Explore {category} Courses
//         </Typography>

//         <Box sx={{ position: "relative", mt: 3,fontFamily:'inter san seriff' }}>
//           <SwipeableViews index={activeStep} onChangeIndex={setActiveStep} enableMouseEvents>
//           {courseChunks.map((chunk, index) => (
//   <Grid container spacing={2} key={index}>
//     {chunk.map((course) => (
//       <Grid item xs={12} sm={6} md={3} key={course.id}>
//         <CourseCard course={course} />
//       </Grid>
//     ))}
//   </Grid>
// ))}
//           </SwipeableViews>

//           <MobileStepper
//             variant="dots"
//             steps={courseChunks.length}
//             position="static"
//             activeStep={activeStep}
//             sx={{ mt: 2, display: "flex", justifyContent: "center", alignItems: "center" }}
//             nextButton={
//               <IconButton onClick={handleNext} disabled={activeStep === courseCategories[category].length - 1}>
//                 <KeyboardArrowRight />
//               </IconButton>
//             }
//             backButton={
//               <IconButton onClick={handleBack} disabled={activeStep === 0}>
//                 <KeyboardArrowLeft />
//               </IconButton>
//             }
//           />
//         </Box>
//       </Paper>
//       <Instructors/>
//       </Container>
//       <Footer/>
//         </div>
//   )
// }

// export default Design


import React, { useEffect, useState } from 'react';
import Navbar from './Navbar.jsx';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  MobileStepper,
  IconButton
} from "@mui/material";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import SwipeableViews from "react-swipeable-views";
import axios from 'axios';
import CourseCard from "./CourseCard.jsx";
import Instructors from "./NavbarLinks/Instructors.jsx";
import Footer from './Footer.jsx';

function Design() {
  const [courses, setCourses] = useState([]);
  const [activeStep, setActiveStep] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetchDesignCourses();
    checkAdminStatus();
  }, []);

  const fetchDesignCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5002/category/all/Design");
      const data = res.data;
      if (Array.isArray(data)) {
        const formatted = data.map(course => ({
          ...course,
          price: Number(course.price) || 0,
          rating: Number(course.rating) || 0,
          bestseller: course.bestseller || false
        }));
        setCourses(formatted);
      } else {
        setCourses([]);
      }
    } catch (error) {
      console.error("Error fetching Design courses:", error);
      setCourses([]);
    }
  };

  const checkAdminStatus = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.role === 'admin') {
      setIsAdmin(true);
    }
  };

  const handleDeleteCourse = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5002/courses/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchDesignCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };

  const chunkCourses = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const courseChunks = chunkCourses(courses, 4);

  const handleNext = () => {
    if (activeStep < courseChunks.length - 1) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1);
    }
  };

  return (
    <div>
      <Navbar />
      <Container sx={{ mt: 8 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
          Design Courses
        </Typography>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
          Courses to get you started
        </Typography>
        <Typography variant="h6" gutterBottom>
          Explore courses from experienced, real-world experts.
        </Typography>

        <Paper sx={{ p: 4, mb: 4, border: "1px solid #d1d7dc" }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
            Explore Design Courses
          </Typography>

          <Box sx={{ mt: 3, fontFamily: 'inter san seriff' }}>
            <SwipeableViews index={activeStep} onChangeIndex={setActiveStep} enableMouseEvents>
              {courseChunks.map((chunk, idx) => (
                <Grid container spacing={2} key={idx}>
                  {chunk.map((course) => (
                    <Grid item xs={12} sm={6} md={3} key={course._id}>
                      <CourseCard course={course} isAdmin={isAdmin} onDelete={handleDeleteCourse} />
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
              sx={{ mt: 2, justifyContent: 'center' }}
              nextButton={
                <IconButton onClick={handleNext} disabled={activeStep === courseChunks.length - 1}>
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

        <Instructors />
      </Container>
      <Footer />
    </div>
  );
}

export default Design;