import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Typography,
  Box,
  Button,
  TextField,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Stack,
  CircularProgress
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import Navbar from "./Navbar";
import Footer from './Footer';
import { useCart } from './CartContext';

function Shoppincart() {
  const { cartItems, loaded, removeFromCart, fetchCart } = useCart();

  // always refresh when this page mounts
  useEffect(() => {
    fetchCart();
  }, []);

  if (!loaded) {
    return (
      <Typography
        variant="h6"
        sx={{ mt: 5, ml: 7, fontFamily: 'Inter, sans-serif' }}
      >
        <CircularProgress/>
      </Typography>
    );
  }

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div>
      <Navbar />

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mt: 5,
          ml: 7,
          fontFamily: "Inter, sans-serif",
        }}
      >
        Shopping Cart
      </Typography>

      <Typography variant="body1" sx={{ fontWeight: "bold", mt: 3, ml: 7 }}>
        {cartItems.length} Course{cartItems.length !== 1 ? "s" : ""} in cart
      </Typography>

      <Divider sx={{ width: "90%", ml: 7, mt: 1, mb: 3 }} />

      {cartItems.length === 0 ? (
        <Box sx={{ ml: 7, mt: 2, mb: 10, textAlign: 'center' }}>
          <div style={{ marginLeft: '10px' }}>
            <img
              src="https://s.udemycdn.com/browse_components/flyout/empty-shopping-cart-v2.jpg"
              srcSet="https://s.udemycdn.com/browse_components/flyout/empty-shopping-cart-v2.jpg 1x, https://s.udemycdn.com/browse_components/flyout/empty-shopping-cart-v2-2x.jpg 2x"
              alt="Empty cart"
              width="240"
              height="180"
            />
          </div>

          <Typography sx={{ mt: 2, fontSize: '1.1rem', fontWeight: 'bold' }}>
            Your cart is empty. Keep shopping to find a course!
          </Typography>

          <Link to="/" style={{ textDecoration: 'none' }}>
            <Button
              variant="contained"
              sx={{
                mt: 3,
                backgroundColor: '#6d28d2',
                color: 'white',
                fontWeight: 'bold',
                textTransform: 'none',
                '&:hover': { backgroundColor: '#5a21b6' },
              }}
            >
              Keep Shopping
            </Button>
          </Link>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', ml: 7, mr: 7 ,outline:'none',border:'none'}}>
          <Box sx={{ flex: 1, mr: 4, outline:'none',border:'none',mb:5}}>
            {cartItems.map((course) => (
                    <React.Fragment key={course._id}>
              <Card key={course._id} variant="outlined" sx={{ display: 'flex', mb: 3 ,outline:'none',
                border:'none' }}>
                <CardMedia
                  component="img"
                  sx={{ width: 250, height: 160 }}
                  image={`http://localhost:5002${course.image}`}
                />
                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {course.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    By: {course.instructor}
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 0.7,fontWeight:'bold' }}>
                    ${course.price}
                  </Typography>
                  <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'gray' }}>
              $ {(course.price * 1.3).toFixed(2)}
            </Typography>
                  <Stack direction="row" spacing={2} mt={1}>
                    <Button
                      size="small"
                      color="secondary"
                      startIcon={<DeleteIcon />}
                      onClick={() => removeFromCart(course._id)}
                      sx={{ textTransform: 'none' }}
                    >
                      Remove
                    </Button>
                    <Button size="small" sx={{ textTransform: 'none' }} startIcon={<FavoriteBorderIcon />}>
                      Save for Later
                    </Button>
                    <Button size="small" sx={{ textTransform: 'none' }} startIcon={<BookmarkBorderIcon />}>
                      Move to Wishlist
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
                      <Divider sx={{ width: '100%', my: 2 }} />
                      </React.Fragment>
            ))}
          </Box>

          <Box
            sx={{
              width: 300,
              p: 2,
              border: '1px solid #ddd',
              borderRadius: 2,
              backgroundColor: '#f9f9f9',
              height: 'fit-content',
              mb: 10,
              outline:'none',
            }}
          >
            <Typography variant="body1">Total</Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'black' }}>
              $ {total.toFixed(2)}
            </Typography>
            <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'gray' }}>
              $ {(total * 1.3).toFixed(2)}
            </Typography>
            <Typography variant="body1">30% off</Typography>
            <Link to='/Payment'>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  mt: 1,
                  backgroundColor: '#6d28d2',
                  color: 'white',
                  fontWeight: 'bold',
                  '&:hover': { backgroundColor: '#5a21b6' },
                  textTransform: 'none'
                }}
              >
                Proceed to Checkout
              </Button>
            </Link>
            <Typography variant="body2" sx={{ color: '#666', mb: 2, fontSize: '0.75rem', mt: 1 }}>
              You won't be charged yet
            </Typography>

            <Divider sx={{ my: 1 }} />

            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Promotions
            </Typography>

            <Stack direction="row" spacing={1}>
              <TextField
                label="Enter Coupon"
                variant="outlined"
                size="small"
                fullWidth
              />
              <Button
                variant="contained"
                sx={{
                  backgroundColor: '#6d28d2',
                  color: 'white',
                  fontWeight: 'bold',
                  whiteSpace: 'nowrap',
                  textTransform: 'none'
                }}
              >
                Apply
              </Button>
            </Stack>
          </Box>
        </Box>
      )}

      <Footer />
    </div>
  );
}

export default Shoppincart;
