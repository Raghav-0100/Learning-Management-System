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
  CardActionArea,
  CardActions
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext.jsx';

const CourseCard = ({ course, isAdmin, onDelete }) => {
  const navigate = useNavigate();
  const { addToCart, removeFromCart, cartItems } = useCart();

  const isAlreadyInCart = cartItems.some(item => item._id === course._id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Add to Cart Clicked", course._id); 
  
    try {
      await addToCart(course);
    } catch (err) {
      console.error("Cart Error:", err);
    }
  };
  

  const handleCart = (e) => {
    navigate(`/cart`);
  };

  const handleUpdateCourse = () => {
    navigate(`/update-course/${course._id}`);
  };

  const handleCourse = () => {
    navigate(`/course/${course._id}`);
  };

  return (
    <Card sx={{ maxWidth: 280, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea sx={{ flexGrow: 1 }} onClick={handleCourse}>
        <CardMedia
          component="img"
          height="160"
          image={`http://localhost:5002${course.image}`}
          alt={course.title}
        />
        <CardContent>
          <Typography variant="h6" gutterBottom>{course.title}</Typography>
          <Typography variant="body2">{course.instructor}</Typography>
          <Box display="flex" alignItems="center" mt={1}>
            <Typography variant="body2" fontWeight="bold" mr={1}>{course.rating}</Typography>
            <Rating value={course.rating} precision={0.5} readOnly size="small" />
          </Box>
          {course.bestseller && (
            <Chip label="Bestseller" size="small" sx={{ mt: 1, bgcolor: '#eceb98', color: '#3d3c0a' }} />
          )}
          <Typography variant="h6" mt={2}>$ {course.price.toFixed(2)}</Typography>
        </CardContent>
      </CardActionArea>

      <CardActions>
        {isAdmin ? (
          <>
            <Button fullWidth variant="outlined" color="primary" onClick={handleUpdateCourse} sx={{ textTransform: 'none' }}>
              Update
            </Button>
            <Button fullWidth variant="outlined" color="error" onClick={() => onDelete(course._id)} sx={{ textTransform: 'none' }}>
              Delete
            </Button>
          </>
        ) : isAlreadyInCart ? (
          <Button
            fullWidth
            variant="contained"
            onClick={handleCart}
            sx={{ textTransform: 'none' }}
          >
            Go to cart
          </Button>
        ) : (
          <Button
            fullWidth
            variant="contained"
            onClick={handleAddToCart}
            sx={{ textTransform: 'none' }}
          >
            Add to Cart
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default CourseCard;
