import React, { useState } from 'react';
import { useCart } from './CartContext';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Rating,
  Box,
  Chip,
  Button,
  CardActionArea,
} from '@mui/material';
import { Link } from 'react-router-dom';

const CourseCard = ({ course, onClick }) => {
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(course);
    setAddedToCart(true);
  };


  return (
    <Card
      onClick={onClick}
      sx={{
        maxWidth: 280,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
      }}
    >
      <CardActionArea sx={{ flexGrow: 1 }}>
        <CardMedia
          component="img"
          height="160"
          image={course.image}
          alt={course.title}
        />
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold', fontSize: '1rem', fontFamily: 'Inter, sans-serif' }}>
            {course.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'Inter, sans-serif' }}>
            {course.instructor}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, fontFamily: 'Inter, sans-serif' }}>
            <Typography variant="body2" color="primary" sx={{ fontWeight: 'bold', mr: 1 }}>
              {course.rating}
            </Typography>
            <Rating value={course.rating} precision={0.5} readOnly size="small" />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1, fontFamily: 'Inter, sans-serif' }}>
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
                width: 'fit-content',
              }}
            />
          )}
          <Box sx={{ mt: 'auto', pt: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              ${course.price.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>

      

      {addedToCart ? (
        <Link to="/Cart" onClick={(e) => e.stopPropagation()} style={{ textDecoration: 'none' }}>
          <Button
            variant="contained"
            fullWidth
            sx={{
              color: 'white',
              backgroundColor: '#6d28d2',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 'bold',
            }}
          >
            Go to Cart
          </Button>
        </Link>
      ) : (
        <Button
          variant="contained"
          fullWidth
          onClick={handleAddToCart}
          sx={{
            color: 'white',
            backgroundColor: '#6d28d2',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 'bold',
          }}
        >
          Add to Cart
        </Button>
      )}
    </Card>
  );
};

export default CourseCard;





 