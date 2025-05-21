import React,{useState} from 'react';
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
import { useTranslation } from 'react-i18next';

const CourseCard = ({ course, isAdmin, isOwned, onDelete }) => {
  const navigate = useNavigate();
  const {t,i18n}=useTranslation();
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
    <Card sx={{ maxWidth: 280, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea sx={{ flexGrow: 1 }} onClick={handleCourse}>
        <CardMedia
          component="img"
          height="160"
          image={`http://localhost:5002${course.image}`}
        //  alt={course.title}
        />
        <CardContent>
          <Typography variant="body1" gutterBottom sx={{fontWeight:'bold',color:'#202040'}} > {course.title
     .split(" ")
     .slice(0, 3)
     .join(" ")}</Typography>
          <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">{course.instructor}</Typography>
          <Box display="flex" alignItems="center" mt={1}>
            <Typography variant="body2" fontWeight="bold" mr={1}>{course.rating}</Typography>
            <Rating value={course.rating} precision={0.5} readOnly size="small" />
          </Box>
          {course.bestseller && (
            <Chip label="Bestseller" size="small" sx={{ mt: 1, bgcolor: '#eceb98', color: '#3d3c0a' }} />
          )}
          <Box>
          <Typography variant="body1" mt={2} sx={{fontWeight:'bold',color:'#202040'}}>$ {course.price.toFixed(2)}</Typography>
           <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'gray' }}>
                        $ {(course.price * 1.3).toFixed(2)}
                      </Typography>
                      </Box>
        </CardContent>
      </CardActionArea>

      <CardActions>
        {isAdmin ? (
          <>
            <Button fullWidth variant="outlined" onClick={handleUpdateCourse} sx={{ textTransform: 'none' }}>
              {t('Coursecard.Update')}
            </Button>
            <Button fullWidth variant="outlined" color="error" onClick={() => onDelete(course._id)} sx={{ textTransform: 'none' }}>
              {t('Coursecard.Delete')}
            </Button>
          </>
        ) : isOwned ? (
          <Button fullWidth variant="contained" onClick={handleViewCourse} sx={{ textTransform: 'none' }}>
            {t('Coursecard.View Course')}
          </Button>
        ) : isAlreadyInCart ? (
          <Button fullWidth variant="contained" onClick={handleGoToCart} sx={{ textTransform: 'none' }}>
        {t('Coursecard.Go to Cart')}
          </Button>
        ) : (
          <Button fullWidth variant="contained" onClick={handleAddToCart} sx={{ textTransform: 'none' }}>
            {t('Coursecard.Add to Cart')}
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default CourseCard;
