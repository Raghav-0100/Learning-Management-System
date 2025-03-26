import React from 'react'
import Navbar from "./Navbar";
import Footer from './Footer';
import { Typography,
         Box ,
         Divider ,
         Button,
         TextField
        } from '@mui/material';

function Shoppincart() {
  return (
    <div>
        <Navbar/>
        <Typography variant="h4" sx={{ fontWeight: "bold", mt:5, ml:7 }}>
              Shopping Cart
            </Typography>
            <Typography variant="body1" sx={{ fontWeight:"bold",mt:3, ml:7}}>
              1 Course in Cart
            </Typography>
            <Divider sx={{ width: "50%", ml:7 }} />
            <Box sx={{mb:5, ml:125}}>
            <Typography variant="body1">
              Total
            </Typography>
            <Typography variant="h4" sx={{fontWeight:"bold"}} >
              $69
            </Typography>
            <Typography
      variant="body1"
        sx={{ textDecoration: 'line-through', color: 'gray' }}
      >
      $99
    </Typography>
            <Typography variant="body1" >
              30%off
            </Typography>
            <Button
  variant="outlined"
  sx={{
    color: "white",
    backgroundColor: "#6d28d2",
    paddingleft: '10px',
    fontWeight:'bold'
  }}
>
  Proceed to Checkout 
</Button>
<Typography 
  variant="body1" 
  sx={{ color: '#666', mb: 2, fontSize: '0.7rem' , mt:1}}>
  You won't be charged yet
</Typography>
<Divider sx={{ width: "80%" }} />
<Typography 
  variant="body1" 
  sx={{ fontWeight:"bold",mb: 2, mt:1}}>
  Promotions
</Typography>
<TextField
            
            label="Enter Coupon"
            id="outlined-size-small"
            defaultValue="Enter Coupon"
            size="small"
            name="password"
            style={{ marginBottom: '1rem' }}
          />

          <Button variant="contained"
          sx={{
            color: "white",
            backgroundColor: "#6d28d2",
             fontWeight:'bold'
          }}>
            Apply
          </Button>

            </Box>
            <Footer/>
        </div>
  )
}

export default Shoppincart