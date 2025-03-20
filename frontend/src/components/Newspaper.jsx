import React from 'react';
import './Newspaper.css';
import Button from '@mui/material/Button';
import {Box,Container,Grid,Typography} from '@mui/material';

function Newspaper() {
  return (
    <div className="headline-container">

      <div className="headline">
         <Typography variant='h4' gutterBottom sx={{fontWeight:"bold"}}>
         Top trends for the future of work
         </Typography>
         <Typography variant='body1' paragraph sx={{fontsize:'1.1rem', maxWidth:500}}>
         Our 2025 Global Learning & Skills Trends Report is out now! Find out how to
         build the skills to keep pace with change.         
         </Typography>

        <Button
          variant="outlined"
          href="#outlined-buttons"
          sx={{
            color: 'black',
            backgroundColor: '#6d28d2',
            paddingLeft: '20px',
          }}
        >
          Get the report
        </Button>
      </div>


      <div className="ub-reports-banner_ub-reports-banner__mPrLw">
        <img
          src="https://cms-images.udemycdn.com/96883mtakkm8/1qvvR0FDKv9chruIpia6Sc/b2af22a0097e47de4e4354237e3f378c/Onsite_Desktop_GLSTR25.png"
          alt="Collage of images for the latest Udemy Business reports"
           width='800 px' minHeight= '600px'
        />
      </div>
    </div>
  );
}

export default Newspaper;
