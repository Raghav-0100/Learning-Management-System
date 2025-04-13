import React, { useState } from 'react';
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
import { Link } from 'react-router-dom';

const CourseCard = ({ course, isAdmin = false, onDelete }) => {
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    // your existing addToCart logic here if needed
    setAddedToCart(true);
  };

  return (
    <Card sx={{ maxWidth: 280, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea sx={{ flexGrow: 1 }}>
        <CardMedia component="img" height="160" image={course.image} alt={course.title} />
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
          <Typography variant="h6" mt={2}>₹{course.price.toFixed(2)}</Typography>
        </CardContent>
      </CardActionArea>

      <CardActions>
        {addedToCart ? (
          <Link to="/Cart" style={{ width: '100%' }}>
            <Button fullWidth variant="contained" color="primary">Go to Cart</Button>
          </Link>
        ) : (
          <Button fullWidth variant="contained" onClick={handleAddToCart}>Add to Cart</Button>
        )}

        {isAdmin && (
          <Button
            fullWidth
            color="error"
            onClick={() => onDelete(course._id)}
          >
            Delete
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default CourseCard;
