import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { Button, Typography, Grid, Box, Container,Paper } from '@mui/material';
import PersonSharpIcon from '@mui/icons-material/PersonSharp';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import { styled } from '@mui/material/styles';

const HeroWrapper = styled(Box)(({ theme }) => ({
  backgroundImage: 'url(https://s.udemycdn.com/teaching/billboard-desktop-v4.jpg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  width: '100%', 
  Height:'100%',
  minHeight: '80vh', 
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  padding: '30px 16px',
  fontFamily: "Inter, sans-serif",

  [theme.breakpoints.down('sm')]: {
    minHeight: '30vh', 
    padding: '20px 8px', 
  }
}));

//<img src="https://s.udemycdn.com/teaching/billboard-desktop-v4.jpg" srcset="https://s.udemycdn.com/teaching/billboard-desktop-v4.jpg 1x, https://s.udemycdn.com/teaching/billboard-desktop-2x-v4.jpg 2x" alt="" width="1500" height="500" class="hero-header--billboard--UiSFW " loading="lazy"></img>


function TeachOnUdemy() {
  return (
    <div>
    <Navbar/>
   
    <HeroWrapper>
        <Container>
          <Paper
            sx={{
              width:'50%',
              maxWidth: 400,
              maxHeight: 300,
              p: 4,
              backgroundColor: 'white',
              boxShadow: '0 2px 4px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.08)',
              fontFamily: "Inter, sans-serif"
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold',   color:'#202040',fontSize: '2rem' ,fontFamily: 'Georgia, Times New Roman, Times, serif',mb:1}}>
            Come teach with us
            </Typography>
            <Typography variant="h6" sx={{ mb:1,color: '#1c1d1f', fontWeight: 'normal',fontFamily: "Inter, sans-serif" }}>
            Become an instructor and change lives — including your own
            </Typography>
            <Button variant="contained" sx={{textTransform:'none',alignItems:'center', justifyContent: 'center',}} fullWidth>Get Started</Button>
          </Paper>
        </Container>
      </HeroWrapper>
      
   
   <Typography variant='h3' sx={{fontWeight:'bold',mt:3
            ,textAlign: 'center',
            fontFamily: 'Georgia, Times New Roman, Times, serif',
            color:'#202040',
            mb:2
   }}>
   So many reasons to start
   </Typography>
   

   <Box sx={{ flexGrow: 1, px: 5,mb:5 }}>
        <Grid container spacing={4} justifyContent="center">
      
          <Grid item xs={12} sm={6} md={4}>
         <Typography  sx={{fontWeight:'bold',textAlign:'center',
            color:'#202040'}}>
                 <img src="https://s.udemycdn.com/teaching/value-prop-teach-v3.jpg" srcset="https://s.udemycdn.com/teaching/value-prop-teach-v3.jpg 1x, https://s.udemycdn.com/teaching/value-prop-teach-2x-v3.jpg 2x" alt="" width="100" height="100" loading="lazy"></img>
                 </Typography>
                 <Typography sx={{fontWeight:'bold',ml:15,mb:2}}>Teach your way</Typography>
         <Typography>Publish the course you want, in the way you want, and always have control of your own content.</Typography>
      
          </Grid>

     
          <Grid item xs={12} sm={6} md={4}>
          <Typography  sx={{fontWeight:'bold',ml:16,
            color:'#202040'}}>
               <img src="https://s.udemycdn.com/teaching/value-prop-inspire-v3.jpg" srcset="https://s.udemycdn.com/teaching/value-prop-inspire-v3.jpg 1x, https://s.udemycdn.com/teaching/value-prop-inspire-2x-v3.jpg 2x" alt="" width="100" height="100" loading="lazy"></img>
                 </Typography>
               
                 <Typography sx={{fontWeight:'bold',ml:15,mt:1,mb:1}}>Teach your way</Typography>
   <Typography>Publish the course you want, in the way you want, and always have control of your own content.</Typography>
          </Grid>

       
          <Grid item xs={12} sm={6} md={4}>
          <Typography  sx={{fontWeight:'bold',ml:16,
            color:'#202040'}}>
                 <img src="https://s.udemycdn.com/teaching/value-prop-get-rewarded-v3.jpg" srcset="https://s.udemycdn.com/teaching/value-prop-get-rewarded-v3.jpg 1x, https://s.udemycdn.com/teaching/value-prop-get-rewarded-2x-v3.jpg 2x" alt="" width="100" height="100" loading="lazy"></img>
                 
                 </Typography>
                 <Typography sx={{fontWeight:'bold',mt:1,ml:15,mb:1}}>Teach your way</Typography>
          <Typography>Publish the course you want, in the way you want, and always have control of your own content.</Typography>
          </Grid>

        </Grid>
      </Box>
<Typography sx={{textAlign:'center'}}>
      <img class="here-to-help--teach-image-1--yeGN-" src="https://s.udemycdn.com/teaching/support-1-v3.jpg" srcset="https://s.udemycdn.com/teaching/support-1-v3.jpg 1x, https://s.udemycdn.com/teaching/support-1-2x-v3.jpg 2x" alt="" width="480" height="480" loading="lazy"></img>
  </Typography> 
  <Typography variant='h3'  sx={{mb:1,textAlign:'center',fontWeight:'bold',fontFamily: 'Georgia, Times New Roman, Times, serif',color:'#202040'}}>
  You won’t have to do it alone
    </Typography>
    <Typography sx={{fontFamily:'Inter,sans-serif',textAlign:'center'}}>
    Our Instructor Support Team is here to answer your questions and review 
      </Typography>
      <Typography sx={{fontFamily:'Inter,sans-serif',textAlign:'center'}}>
      your test video, while our Teaching Center gives you plenty of resources to 
      </Typography>
      <Typography sx={{fontFamily:'Inter,sans-serif',textAlign:'center'}}>
      help you through the process. Plus, get the support of experienced 
      </Typography>
      <Typography sx={{fontFamily:'Inter,sans-serif',textAlign:'center',mb:6}}>
      instructors in our online community.
      </Typography>

      <Typography variant='h2' sx={{mt:20,fontWeight:'bold',textAlign:'center',fontFamily: 'Georgia, Times New Roman, Times, serif',color:'#202040'}}>Become an instructor today</Typography>
      <Typography variant='h5' sx={{mt:2,textAlign:'center',fontFamily: 'Inter,sans-serif',color:'#202040'}}>Join one of the world’s largest online learning</Typography>
      <Typography variant='h5' sx={{mt:2,textAlign:'center',fontFamily: 'Inter,sans-serif',color:'#202040'}}>marketplaces.</Typography>
              <Button variant="contained" sx={{textTransform:'none',textAlign:'center',mt:4,ml:74,mb:10}} >Get Started</Button>
   <Footer/>
        </div>
  )
}

export default TeachOnUdemy