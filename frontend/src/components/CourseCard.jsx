import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Rating,
  Box,
  Chip,
  Button,
  Stack
} from '@mui/material';



const CourseCard = ({ course }) => {
  return (
    <Card sx={{ maxWidth: 280, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="160"
        image={course.image}
        alt={course.title}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
          {course.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {course.instructor}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
          <Typography variant="body2" color="primary" sx={{ fontWeight: 'bold', mr: 1 }}>
            {course.rating}
          </Typography>
          <Rating value={course.rating} precision={0.5} readOnly size="small" />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({course.ratingCount})
          </Typography>
        </Box>
        {course.bestseller && (
          <Chip
            label="Bestseller"
            size="small"
            sx={{
              bgcolor: '#eceb98',
              color: '#3d3c0a',
              fontWeight: 'bold',
              mt: 1,
              width: 'fit-content'
            }}
          />
        )}
        <Box sx={{ mt: 'auto', pt: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            ${course.price.toFixed(2)}
          </Typography>
        </Box>
        <Button variant="contained" >add to Cart</Button>
      </CardContent>
    </Card>
  );
};

export default CourseCard;
