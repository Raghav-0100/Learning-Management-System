import * as React from 'react';
import Footer from "./Footer.jsx";
import Companies from './Companies.jsx';
import Courses from './CourseSection.jsx'
import Navbar from './Navbar.jsx';
import HeroSection from './HeroSection.jsx';
import MobileAppSection from './MobileAppSection.jsx';
import Newspaper from './Newspaper.jsx';


export default function Home() {
  
    return (
      <div>
    <Navbar/>
    <HeroSection/>
   <Courses/>
   <Companies/>
   <MobileAppSection/>
   <Newspaper/>
   <Footer/>
    </div>
    );
  }
  

