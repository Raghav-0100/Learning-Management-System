import React from 'react'
import Navbar from "./Navbar";
import Footer from './Footer';
import { Typography,
         Box ,
         Button,
         TextField,
         Card,
          CardContent,
          CardMedia,
          Divider,
          Stack,
        } from '@mui/material';  
        import DeleteIcon from '@mui/icons-material/Delete';
        import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
        import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';


function Shoppincart() {
  return (
    <div>
      <Navbar/>
      <Typography variant="h4" sx={{fontWeight:"bold",mt:5,ml:7,fontFamily:"Inter,san-serif"}}>
        Shopping Cart
        </Typography>
        <Typography variant="body1" sx={{fontWeight:"bold",mt:3,ml:7}}>
           1 Course in cart
        </Typography>
        <Divider sx={{width:"50%", ml:7}}/>
       <Box sx={{ display: 'flex', justifyContent: 'space-between', ml: 7, mt: 2, mr: 7 }}>


  <Card variant="outlined" sx={{ display: 'flex', flex: 1, mr: 2 , mb:10}}>
    <CardMedia
      component="img"
      sx={{ width: 160 ,height:100}}
      image="data:image/jpeg;base64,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"
    />
    <CardContent sx={{ flex: 1 }}>
      <Typography variant="subtitle1" fontWeight="bold">
        ChatGPT, DeepSeek, Grok and 30+ More AI Marketing Assistants
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        By Anton Voroniuk and 2 others
      </Typography>

      <Stack direction="row" alignItems="center" spacing={1} mt={1}>
        <Typography variant="body2">4.4 ⭐ (531 ratings)</Typography>
      </Stack>

      <Typography variant="body2" color="text.secondary" mt={1}>
        14 total hours • 221 lectures • All Levels
      </Typography>

      <Stack direction="row" spacing={2} mt={1}>
        <Button size="small" color="secondary" startIcon={<DeleteIcon />}>
          Remove
        </Button>
        <Button size="small" startIcon={<FavoriteBorderIcon />}>
          Save for Later
        </Button>
        <Button size="small" startIcon={<BookmarkBorderIcon />}>
          Move to Wishlist
        </Button>
      </Stack>
    </CardContent>
  </Card>


  <Box
    sx={{
      width: 300,
      p: 2,
      border: '1px solid #ddd',
      borderRadius: 2,
      backgroundColor: '#f9f9f9',
      height: 'fit-content',
      mb:10
    }}
  >
    <Typography variant="body1">Total</Typography>
    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
      ₹699
    </Typography>
    <Typography
      variant="body1"
      sx={{ textDecoration: 'line-through', color: 'gray' }}
    >
      ₹999
    </Typography>
    <Typography variant="body1">30% off</Typography>

    <Button
      variant="contained"
      fullWidth
      sx={{
        mt: 1,
        backgroundColor: '#6d28d2',
        color: 'white',
        fontWeight: 'bold',
        '&:hover': { backgroundColor: '#5a21b6' },
      }}
    >
      Proceed to Checkout
    </Button>

    <Typography
      variant="body2"
      sx={{ color: '#666', mb: 2, fontSize: '0.75rem', mt: 1 }}
    >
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
        }}
      >
        Apply
      </Button>
    </Stack>
  </Box>
</Box>
<Footer/>
        </div>
  )
}

export default Shoppincart


