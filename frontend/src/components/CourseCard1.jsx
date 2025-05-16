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
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext.jsx';


const CourseCard = ({ course, isAdmin, isOwned, onDelete }) => {
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();

  const isAlreadyInCart = cartItems.some(item => item._id === course._id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await addToCart(course);
    } catch (err) {
      console.error("Cart Error:", err);
    }
  };

  const handleGoToCart = () => {
    navigate('/cart');
  };

  const handleUpdateCourse = () => {
    navigate(`/update-course/${course._id}`);
  };

  const handleCourse = () => {
    navigate(`/course/${course._id}`);
  };

  const handleViewCourse = () => {
    navigate(`/course/${course._id}`);
  };

  return (
    <Card sx={{    width: { xs: '60%', sm: '40%', md: '20%' }, height: '50%', display: 'flex', flexDirection: 'column' , gap:5}}>
      <CardActionArea sx={{ flexGrow: 1 }} onClick={handleCourse}>
        <CardMedia
          component="img"
          image={`http://localhost:5002${course.image}`}
                height="160"
                width="200"
          alt={course.title}
        />
        <CardContent>
          <Typography variant="body1" gutterBottom sx={{fontWeight:'bold'}}> {course.title
     .split(" ")
     .slice(0, 3)
     .join(" ")}</Typography>
          <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">{course.instructor}</Typography>
     
          {course.bestseller && (
            <Chip label="Bestseller" size="small" sx={{ mt: 1, bgcolor: '#eceb98', color: '#3d3c0a' }} />
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default CourseCard;
