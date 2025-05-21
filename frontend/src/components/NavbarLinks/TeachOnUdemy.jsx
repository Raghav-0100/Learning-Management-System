import React,{useState} from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { Button, Typography, Grid, Box, Container,Paper } from '@mui/material';
import PersonSharpIcon from '@mui/icons-material/PersonSharp';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import { styled } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';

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




function TeachOnUdemy() {
  const {t,i8n}= useTranslation();
  return (
    <div>
    <Navbar/>
   
    <HeroWrapper>
     <Container maxWidth="md" sx={{ ml: { xs: 0, sm: 2, md: 4 } }}>
      <Paper
        sx={{
          width: {xs:'40%',sm:'50%',md:'50%'},
          maxWidth: 400,
          p: { xs: 2, sm: 3, md: 4 }, 
          backgroundColor: 'white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.08)',
          fontFamily: "Inter, sans-serif",
          mr: '70px', 
        }}
      >
           <Typography
             variant="h6"
             gutterBottom
             sx={{
               fontWeight: 'bold',
               fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
               fontFamily: 'Georgia, Times New Roman, Times, serif',
               mb: 1
             }}
           >
            {t('Teach.title1')}
            </Typography>

            
            <Typography
              variant="h6"
              sx={{
                color: '#1c1d1f',
                fontWeight: 'normal',
                fontSize: { xs: '1rem', sm: '1.1rem' },
                fontFamily: "Inter, sans-serif"
              }}
            >
            {t('Teach.title2')}
            </Typography>

            <Button variant="contained" sx={{textTransform:'none',alignItems:'center', justifyContent: 'center',xs:'none'}} fullWidth>{t('Teach.button')}</Button>
          </Paper>
        </Container>
      </HeroWrapper>
      
   
   <Typography variant='h3' sx={{fontWeight:'bold',mt:3
            ,textAlign: 'center',
            fontFamily: 'Georgia, Times New Roman, Times, serif',
            color:'#202040',
            mb:2
   }}>
              {t('Teach.title4')}
   </Typography>
   

   <Box sx={{ flexGrow: 1, px: 5,mb:5 }}>
        <Grid container spacing={4} justifyContent="center">
      
          <Grid item xs={12} sm={6} md={4}>
         <Typography  sx={{fontWeight:'bold',textAlign:'center',
            color:'#202040'}}>
                 <img src="https://s.udemycdn.com/teaching/value-prop-teach-v3.jpg" srcset="https://s.udemycdn.com/teaching/value-prop-teach-v3.jpg 1x, https://s.udemycdn.com/teaching/value-prop-teach-2x-v3.jpg 2x" alt="" width="100" height="100" loading="lazy"></img>
                 </Typography>
                 <Typography sx={{fontWeight:'bold',ml:15,mb:2}}>{t('Teach.title5')}</Typography>
         <Typography>{t('Teach.title6')}</Typography>
      
          </Grid>

     
          <Grid item xs={12} sm={6} md={4}>
          <Typography  sx={{fontWeight:'bold',ml:16,
            color:'#202040'}}>
               <img src="https://s.udemycdn.com/teaching/value-prop-inspire-v3.jpg" srcset="https://s.udemycdn.com/teaching/value-prop-inspire-v3.jpg 1x, https://s.udemycdn.com/teaching/value-prop-inspire-2x-v3.jpg 2x" alt="" width="100" height="100" loading="lazy"></img>
                 </Typography>
               
                 <Typography sx={{fontWeight:'bold',ml:15,mt:1,mb:1}}>{t('Teach.title5')}</Typography>
   <Typography>{t('Teach.title6')}</Typography>
          </Grid>

       
          <Grid item xs={12} sm={6} md={4}>
          <Typography  sx={{fontWeight:'bold',ml:16,
            color:'#202040'}}>
                 <img src="https://s.udemycdn.com/teaching/value-prop-get-rewarded-v3.jpg" srcset="https://s.udemycdn.com/teaching/value-prop-get-rewarded-v3.jpg 1x, https://s.udemycdn.com/teaching/value-prop-get-rewarded-2x-v3.jpg 2x" alt="" width="100" height="100" loading="lazy"></img>
                 
                 </Typography>
                 <Typography sx={{fontWeight:'bold',mt:1,ml:15,mb:1}}>{t('Teach.title5')}</Typography>
          <Typography>{t('Teach.title6')}</Typography>
          </Grid>

        </Grid>
      </Box>
<Typography sx={{textAlign:'center'}}>
      <img class="here-to-help--teach-image-1--yeGN-" src="https://s.udemycdn.com/teaching/support-1-v3.jpg" srcset="https://s.udemycdn.com/teaching/support-1-v3.jpg 1x, https://s.udemycdn.com/teaching/support-1-2x-v3.jpg 2x" alt="" width="480" height="480" loading="lazy"></img>
  </Typography> 
  <Typography variant='h3'  sx={{mb:1,textAlign:'center',fontWeight:'bold',fontFamily: 'Georgia, Times New Roman, Times, serif',color:'#202040'}}>
  {t('Teach.title7')}
     </Typography>
    <Typography sx={{fontFamily:'Inter,sans-serif',textAlign:'center'}}>
    {t('Teach.title8')} 
      </Typography>
      <Typography sx={{fontFamily:'Inter,sans-serif',textAlign:'center'}}>
      {t('Teach.title9')} 
      </Typography>
      <Typography sx={{fontFamily:'Inter,sans-serif',textAlign:'center'}}>
      {t('Teach.title10')} 
      </Typography>
      <Typography sx={{fontFamily:'Inter,sans-serif',textAlign:'center',mb:6}}>
      {t('Teach.title11')}
      </Typography>

      <Typography variant='h2' sx={{mt:20,fontWeight:'bold',textAlign:'center',fontFamily: 'Georgia, Times New Roman, Times, serif',color:'#202040'}}>{t('Teach.title12')}</Typography>
      <Typography variant='h5' sx={{mt:2,textAlign:'center',fontFamily: 'Inter,sans-serif',color:'#202040'}}>{t('Teach.title13')}</Typography>
      <Typography variant='h5' sx={{mt:2,textAlign:'center',fontFamily: 'Inter,sans-serif',color:'#202040'}}>{t('Teach.title14')}</Typography>
              <Button variant="contained" sx={{textTransform:'none',textAlign:'center',mt:4,ml:74,mb:10}} >{t('Teach.button')}</Button>
   <Footer/>
        </div>
  )
}

export default TeachOnUdemy