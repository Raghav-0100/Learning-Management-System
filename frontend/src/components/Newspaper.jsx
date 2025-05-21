import React,{useState} from 'react';
import './Newspaper.css';
import Button from '@mui/material/Button';
import {Box,Container,Grid,Typography} from '@mui/material';
import { useTranslation } from 'react-i18next';

function Newspaper() {
  const {t,i18n}=useTranslation();
  return (
    <div className="headline-container">

      <Grid  xs={12} sm={12} md={6} >
         <Typography variant='h4' gutterBottom sx={{fontWeight:"bold",fontFamily: 'Georgia, Times New Roman, Times, serif'}}>
         {t('news.title1')}
         </Typography>
         <Typography variant='body1' paragraph sx={{fontsize:'1.1rem', maxWidth:500,fontFamily:'Inter,san-serif'}}>
         {t('news.title2')}
         {t('news.title3')}         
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
          {t('news.button')}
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
