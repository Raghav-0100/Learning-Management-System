import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Footer from "./Footer.jsx";
import Companies from './Companies.jsx';
import Courses from './CourseSection.jsx';
import Navbar from './Navbar.jsx';
import HeroSection from './HeroSection.jsx';
import Newspaper from './Newspaper.jsx';
import { Typography } from '@mui/material';


export default function Home() {
  const [user, setUser] = useState(null);

  // useEffect(() => {
  //   axios.get("http://localhost:5002/user", { withCredentials: true })
  //     .then(res => setUser(res.data))
  //     .catch(err => console.error(err));
  // }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      localStorage.setItem("jwt", token);
      // Optionally redirect to homepage or dashboard
      window.location.href = "/";
    }
  }, []);
  

  return (
    <div>
            <Navbar />
      <div>
        {user ? (
          <div>
          <Typography variant='body1' sx={{ fontFamily: "Inter,sans-serif", ml: 6, mt: 3, mb: 3 }}>
          <h2>Welcome back, {user?.username}</h2>
          </Typography>

{/* <p>Email: {user?.email}</p>*/}
{/* <img src={user?.photo} alt="profile" /> */}

          </div>
        ) : (
          <div>
          
          </div>
        )}
      </div>
      <HeroSection />
      <Courses />
      <Companies />
      <Newspaper />
      <Footer />
    </div>
  );
}
