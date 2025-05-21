import React,{ useEffect, useState } from 'react';
import { Container, Paper, Typography, Box } from '@mui/material';
import axios from 'axios';
import { styled } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';

const HeroWrapper = styled(Box)(({ theme }) => ({
  backgroundImage: 'url(https://s.udemycdn.com/browse_components/billboard/fallback_banner_image_udlite.jpg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  width: '100%', 
  Height:'100%',
  minHeight: '60vh', 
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


const HeroSection = () => {
   const { t, i18n } = useTranslation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5002/user", { withCredentials: true })
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleLogout = () => {
    window.open("https://accounts.google.com/Logout", "_blank");
    setTimeout(() => {
      window.location.href = "http://localhost:5002/Logout";
    }, 1000);
  };

 
  return (
    <div>
      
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
      {t('Learning that gets you')}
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
      {t('Expand your horizons with learning that worldwide from $99.')}
    </Typography>
  </Paper>
</Container>

      </HeroWrapper>
      
      <Box sx={{ textAlign: "center", mt: 4, mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: "bold", color: "#1c1d1f" ,fontFamily: 'Georgia, Times New Roman, Times, serif'}}>
          {t('All the skills you need in one place')}
        </Typography>
 
        <Typography variant="h6" sx={{ color: "#4a4a4a", mt: 1 ,fontFamily:"Inter,sans-serif"}}>
          {t('From critical skills to technical topics, LMS supports your professional development.')}
        </Typography>
      </Box>
    </div>
  );
};

export default HeroSection;

