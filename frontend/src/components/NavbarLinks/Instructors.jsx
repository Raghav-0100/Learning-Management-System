import React , {useState}from 'react'
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
  Button,
  Box,
  MobileStepper,
  IconButton,
  Grid,
} from "@mui/material";
import { useTranslation } from 'react-i18next';


const instructors = [
    {
      name: "Jonas Schmedtmann",
      subject: "JavaScript, React JS",
      rating: 4.7,
      students: "21,19,700",
      courses: 7,
      image: "https://s.udemycdn.com/teaching/billboard-desktop-v4.jpg"
    },
    {
      name: "Maximilian Schwarzmüller",
      subject: "Angular, Next.js",
      rating: 4.6,
      students: "32,81,264",
      courses: 63,
      image: "https://s.udemycdn.com/browse_components/billboard/fallback_banner_image_udlite.jpg"
    },
    {
      name: "Academind by Maximilian Schwarzmüller",
      subject: "Docker, Django",
      rating: 4.6,
      students: "32,43,848",
      courses: 48,
      image: "https://s.udemycdn.com/teaching/billboard-desktop-v4.jpg"
    },
    {
      name: "Stephen Grider",
      subject: "React JS, Node.Js",
      rating: 4.6,
      students: "15,01,613",
      courses: 37,
      image: "https://s.udemycdn.com/teaching/billboard-desktop-v4.jpg"
    }
  ];
  
  
  
function Instructors() {
  const {t,i18n}=useTranslation();
  return (
    <div>
    <Box sx={{ mt: 6,p:10 }}>
  <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
    {t('Instructors.title1')}
  </Typography>
  <Typography variant="subtitle1" gutterBottom sx={{ color: "gray" }}>
  {t('Instructors.title2')}
  </Typography>

  <Grid container spacing={2} sx={{ mt: 2 }}>
    {instructors.map((instructor, index) => (
      <Grid item xs={12} sm={6} md={3} key={index}>
        <Box
          sx={{
            border: "1px solid #d1d7dc",
            borderRadius: "5px",
            p: 2,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <img
              src={instructor.image}
              alt={instructor.name}
              style={{ width: 60, height: 60, borderRadius: "50%", marginRight: 16 }}
            />
            <Box>
              <Typography sx={{ fontWeight: "bold" }}>{instructor.name}</Typography>
              <Typography variant="body2">{instructor.subject}</Typography>
            </Box>
          </Box>
          <Box>
            <Typography variant="body2">
              <strong>{instructor.rating} ⭐</strong>{" "}
              <span style={{ color: "#b4690e" }}>{t('Instructors.title3')}</span>
            </Typography>
            <Typography variant="body2">
              <strong>{instructor.students}</strong> {t('Instructors.title4')}
            </Typography>
            <Typography variant="body2">
              <strong>{instructor.courses}</strong> {t('Instructors.title5')}
            </Typography>
          </Box>
        </Box>
      </Grid>
    ))}
  </Grid>
</Box>

    </div>
  )
}

export default Instructors