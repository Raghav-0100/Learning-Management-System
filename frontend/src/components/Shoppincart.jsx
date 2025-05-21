import React, { useState,useEffect } from 'react';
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
  CircularProgress,
  Grid
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import Navbar from "./Navbar";
import Footer from './Footer';
import { useCart } from './CartContext';
import { useTranslation } from 'react-i18next';

function Shoppincart() {
  const{t,i18n}= useTranslation();
  const { cartItems, loaded, removeFromCart, fetchCart } = useCart();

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
      {t('shop.title1')}
      </Typography>

      <Typography variant="body1" sx={{ fontWeight: "bold", mt: 3, ml: 7 }}>
        {cartItems.length}       {t('shop.title2')}
        {cartItems.length !== 1 ? "s" : ""}       {t('shop.title3')}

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
          {t('shop.title4')}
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
                    {t('shop.title5')}
            </Button>
          </Link>
        </Box>
      ) : (
        
 <Box sx={{ px: { xs: 2, sm: 4, md: 8 }, mt: 3, mb: 10 }}>
  <Grid container spacing={4}>
    <Grid item xs={12} md={8}>
      {cartItems.map((course) => (
        <React.Fragment key={course._id}>
          <Card
            variant="outlined"
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              mb: 3,
            }}
          >
            <CardMedia
              component="img"
              sx={{ width: { xs: '100%', sm: 250 }, height: 160 }}
              image={`http://localhost:5002${course.image}`}
            />
            <CardContent sx={{ flex: 1 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {course.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                By: {course.instructor}
              </Typography>
              <Typography variant="body1" sx={{ mt: 0.7, fontWeight: 'bold' }}>
                ${course.price}
              </Typography>
              <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'gray' }}>
                ${(course.price * 1.3).toFixed(2)}
              </Typography>
              <Stack direction="row" spacing={1} mt={1} flexWrap="wrap">
                <Button size="small" color="secondary" startIcon={<DeleteIcon />} onClick={() => removeFromCart(course._id)} sx={{ textTransform: 'none' }}>
                {t('shop.title6')}
                </Button>
                <Button size="small" sx={{ textTransform: 'none' }} startIcon={<FavoriteBorderIcon />}>
                {t('shop.title7')}
                </Button>
                <Button size="small" sx={{ textTransform: 'none' }} startIcon={<BookmarkBorderIcon />}>
                {t('shop.title8')}
                </Button>
              </Stack>
            </CardContent>
          </Card>
          <Divider sx={{ width: '100%', my: 2 }} />
        </React.Fragment>
      ))}
    </Grid>

    <Grid item xs={12} md={4}>
      <Box
        sx={{
          border: '1px solid #ddd',
          borderRadius: 2,
          backgroundColor: '#f9f9f9',
          p: 2,
          height: 'fit-content'
        }}
      >
        <Typography variant="body1">{t('shop.title14')}</Typography>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'black' }}>
          ${total.toFixed(2)}
        </Typography>
        <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'gray' }}>
          ${(total * 1.3).toFixed(2)}
        </Typography>
        <Typography variant="body1">{t('shop.title9')}</Typography>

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
                  {t('shop.title10')}
          </Button>
        </Link>

        <Typography variant="body2" sx={{ color: '#666', mb: 2, fontSize: '0.75rem', mt: 1 }}>
        {t('shop.title11')}
        </Typography>

        <Divider sx={{ my: 1 }} />

        <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {t('shop.title12')}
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
                  {t('shop.title13')}
          </Button>
        </Stack>
      </Box>
    </Grid>
  </Grid>
</Box>
      )}

      <Footer />
    </div>
  );
}

export default Shoppincart;
