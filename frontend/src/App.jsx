import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home.jsx';
import Courses from './components/NavbarLinks/Courses.jsx';
import Explore from './components/NavbarLinks/Explore.jsx';
import PlansPricing from './components/NavbarLinks/PlansPricing.jsx';
import TeachOnUdemy from './components/NavbarLinks/TeachOnUdemy.jsx';
import UdemyBusiness from './components/NavbarLinks/UdemyBusiness.jsx';
import Navbar from './components/Navbar';
import Profile from './components/Profile';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import Shoppincart from './components/Shoppincart.jsx';
import MyLearning from './components/MyLearning.jsx';
import Course from './components/NavbarLinks/Course.jsx';
import GotoCourse from './components/NavbarLinks/GotoCourse.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Dashboard from './Dashboard';
import AuthSuccess from './components/AuthSuccess'; 
import Design from './components/Design.jsx';
import Development from './components/Development.jsx';
import Marketing from './components/Marketing.jsx';
import Writing from './components/Writing.jsx';
import VideoAnimation from './components/VideoAnimation.jsx';
import MusicAudio from './components/MusicAudio.jsx';
import Business from './components/Business.jsx';
import AIServices from './components/AIServices.jsx';
import Lifestyle from './components/Lifestyle.jsx';
import TechSupport from './components/TechSupport.jsx';
import { ThemeContext } from './main';
import { Switch, Typography, Box } from '@mui/material';
import Payment from './components/PaymentMethods.jsx';
import CourseManager from './components/CourseManager.jsx';
import axios from 'axios';
import CategoryPage from './components/CategoryPage';
import UpdateCourse from './components/UpdateCourse.jsx';
import AddCourseContent from './components/AddCourseContent.jsx'; 
import SearchResults from './components/SearchResults';  
import UpdateCourseContent from './components/UpdateCourseContent';


axios.defaults.baseURL = 'http://localhost:5002'; 


const App = () => {
  const { mode, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      {/* <Box> */}
        {/* <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            p: 2,
            backgroundColor: 'background.paper',
          }}
        >
          <Typography sx={{ mr: 1 }}>{mode === 'light' ? 'Light Mode' : 'Dark Mode'}</Typography>
         <Switch checked={mode === 'dark'} onChange={toggleTheme} />
        </Box> */}

        <Routes>
          <Route path="/gotocourse/:courseId" element={<GotoCourse />} />
          <Route path="/addcoursecontent/:courseId" element={<AddCourseContent />} />
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/plans-pricing" element={<PlansPricing />} />
          <Route path="/teach-on-udemy" element={<TeachOnUdemy />} />
          <Route path="/udemy-business" element={<UdemyBusiness />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Shoppincart />} />
          <Route path="/mylearning" element={<MyLearning />} />
          <Route path="/course/:courseId" element={<Course />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/auth-success" element={<AuthSuccess />} />
          <Route path="/category/all/Design" element={<Design />} />
          <Route path="/category/all/Development" element={<Development />} />
          <Route path="/category/all/Marketing" element={<Marketing />} />
          <Route path="/category/all/Writing" element={<Writing />} />
          <Route path="/category/all/VideoAnimation" element={<VideoAnimation />} />
          <Route path="/category/all/MusicAudio" element={<MusicAudio />} />
          <Route path="/category/all/Business" element={<Business />} />
          <Route path="/category/all/AIServices" element={<AIServices />} />
          <Route path="/category/all/Lifestyle" element={<Lifestyle />} />
          <Route path="/category/all/TechSupport" element={<TechSupport />} />
          <Route path="/Payment" element={<Payment />} />
          <Route path="/manage-courses" element={<CourseManager />} />
          <Route path="/courses/:category" element={<CategoryPage />} />
          <Route path="/update-course/:courseId" element={<UpdateCourse />} />
          <Route path="/updatecoursecontent/:courseId" element={<UpdateCourseContent />} />
          <Route path="/search/:query" element={<SearchResults />} />
        </Routes>
      {/* </Box> */}

      <ToastContainer />
    </>
  );
};

export default App;
