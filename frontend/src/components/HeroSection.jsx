import React,{ useEffect, useState } from 'react';
import { Container, Paper, Typography, Box } from '@mui/material';
import axios from 'axios';
import { styled } from '@mui/material/styles';

const HeroWrapper = styled(Box)(({ theme }) => ({
  backgroundImage: 'url(https://s.udemycdn.com/browse_components/billboard/fallback_banner_image_udlite.jpg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  width: '1340 px',
  minHeight: '400px', 
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  paddingBottom:'30px',
  fontFamily: "Inter, sans-serif"
}));

const HeroSection = () => {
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
        <Container>
          <Paper
            sx={{
              maxWidth: 400,
              maxHeight: 200,
              p: 4,
              backgroundColor: 'white',
              boxShadow: '0 2px 4px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.08)',
              fontFamily: "Inter, sans-serif"
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', fontSize: '2rem' ,fontFamily: 'Georgia, Times New Roman, Times, serif',mb:1}}>
              Learning that gets you
            </Typography>
            <Typography variant="h6" sx={{ color: '#1c1d1f', fontWeight: 'normal',fontFamily: "Inter, sans-serif" }}>
            Expand your horizons with learning that’s worldwide from  $99.
            </Typography>
          </Paper>
        </Container>
      </HeroWrapper>
      
      <Box sx={{ textAlign: "center", mt: 4, mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: "bold", color: "#1c1d1f" ,fontFamily: 'Georgia, Times New Roman, Times, serif'}}>
          All the skills you need in one place
        </Typography>
 
        <Typography variant="h6" sx={{ color: "#4a4a4a", mt: 1 ,fontFamily:"Inter,sans-serif"}}>
          From critical skills to technical topics, LMS supports your professional development.
        </Typography>
      </Box>
    </div>
  );
};

export default HeroSection;

