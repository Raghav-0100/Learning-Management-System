import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { Button,Typography,Box } from '@mui/material'
import Companies from '../Companies'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';

function UdemyBusiness() {
  return (
    <div>
    <Navbar/>
    <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' ,fontFamily: "Inter, sans-serif",mb:2,mt:2,ml:2}}>
    Get your demo
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ color:'#666',fontFamily: "Inter, sans-serif",mb:2,mt:2,ml:3}}>
            Tell us your needs and we’ll start on a custom plan to drive results.
            </Typography>
            <Typography variant="h6" gutterBottom sx={{fontWeight:'bold',fontFamily: "Inter, sans-serif",mb:2,mt:2,ml:3}}>
            With Udemy as your learning partner, you can:
            </Typography>
            <Box sx={{mt:2, ml:2,display: 'flex', alignItems: 'center', fontSize: '2rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'1rem',marginLeft: '0.7rem' }}>Train your entire workforce with over 27,000+ courses in 15 languages
  </Typography>
</Box>
<Box sx={{mt:2, ml:2,display: 'flex', alignItems: 'center', fontSize: '2rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'1rem',marginLeft: '0.7rem' }}> Prep employees for over 200 industry-recognized certification exams
  </Typography>
</Box>
<Box sx={{mt:2, ml:2,display: 'flex', alignItems: 'center', fontSize: '2rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'1rem',marginLeft: '0.7rem' }}> Develop highly skilled tech teams in risk-free practice environments
  </Typography>
</Box>
<Box sx={{mt:2, ml:2,display: 'flex', alignItems: 'center', fontSize: '2rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'1rem',marginLeft: '0.7rem' }}>Identify emerging skills gaps, learning trends, and industry benchmarks
  </Typography>
</Box>
<Box sx={{mt:2, ml:2,display: 'flex', alignItems: 'center', fontSize: '2rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'1rem',marginLeft: '0.7rem' }}>Integrate content with your existing learning management system
  </Typography>
</Box>
<Box sx={{ display: 'flex', justifyContent: 'flex-start', px: 1, mt: 4 }}>
  <Companies />
</Box>

    <Footer/>
        </div>
  )
}

export default UdemyBusiness