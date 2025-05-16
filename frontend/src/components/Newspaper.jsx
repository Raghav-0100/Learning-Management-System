import React from 'react';
import './Newspaper.css';
import Button from '@mui/material/Button';
import {Box,Container,Grid,Typography} from '@mui/material';

function Newspaper() {
  return (
    <div className="headline-container">

      <Grid  xs={12} sm={12} md={6} >
         <Typography variant='h4' gutterBottom sx={{fontWeight:"bold",fontFamily: 'Georgia, Times New Roman, Times, serif'}}>
         Top trends for the future of work
         </Typography>
         <Typography variant='body1' paragraph sx={{fontsize:'1.1rem', maxWidth:500,fontFamily:'Inter,san-serif'}}>
         Our 2025 Global Learning & Skills Trends Report is out now! Find out how to
         build the skills to keep pace with change.         
         </Typography>

        <Button
          variant="outlined"
          href="#outlined-buttons"
          sx={{
            color: '#6d28d2',
            backgroundColor: 'white',
            paddingLeft: '20px',
            fontFamily:'Inter,san-serif',
            fontWeight:"bold",
            textTransform:'none'
          }}
        >
          Get the report
        </Button>
      </Grid>

      <Grid  xs={12} sm={12} md={6} >
        <Box >
        <img
          src="https://cms-images.udemycdn.com/96883mtakkm8/1qvvR0FDKv9chruIpia6Sc/b2af22a0097e47de4e4354237e3f378c/Onsite_Desktop_GLSTR25.png"
          alt="Collage of images for the latest Udemy Business reports"
          width="100%" minHeight="800px"
        />
        </Box>
    </Grid>
    </div>
  );
}

export default Newspaper;
