import * as React from 'react';
import Footer from "./Footer.jsx";
import Companies from './Companies.jsx';
import Courses from './CourseSection.jsx'
import Navbar from './Navbar.jsx';



export default function Home() {
  
    return (
      <div>
    <Navbar/>
   <Courses/>
   <Companies/>
   <Footer/>
    </div>
    );
  }
  

