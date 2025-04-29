import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { Button, Typography, Grid, Box, Card, CardContent, CardActions } from '@mui/material';
import Companies from '../Companies';
import PersonSharpIcon from '@mui/icons-material/PersonSharp';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';

function PlansPricing() {
  return (
    <div>
      <Navbar />

      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontWeight: 'bold',
          mb: 2,
          mt: 2,
          textAlign: 'center',
          fontFamily: 'Georgia, Times New Roman, Times, serif',
          color:'#202040'
        }}
      >
        Choose a plan for success
      </Typography>               

      <Typography
        variant="body1"
        gutterBottom
        sx={{
          color: '#666',
          fontFamily: "Inter, sans-serif",
          mb: 4,
          mt: 2,
          textAlign: 'center',

        }}
      >
        Don't want to buy courses one by one? Pick a plan to help you, your team, or your organization achieve outcomes faster.
      </Typography>

      <Box sx={{ flexGrow: 1, px: 5 }}>
        <Grid container spacing={4} justifyContent="center">
          {/* Card 1 */}
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 ,minHeight:630}}>
              <CardContent>
                <Typography variant="h5" fontWeight="bold" sx={{fontFamily: 'Georgia, Times New Roman, Times, serif',
}}>Personal Plan</Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">For you</Typography>
                <Box sx={{mt:2, display: 'flex', alignItems: 'center', fontSize: '0.7rem', color: 'text.secondary' }}>
  <PersonSharpIcon />
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.3rem' }}>Individual</Typography>
</Box>
                <Typography variant="body1" sx={{ mt: 2,fontWeight:'bold' }}>
                Starting at $850 per month
                </Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">Billed monthly or annually. Cancel anytime.</Typography>
              </CardContent>
              <CardActions>
                <Button fullWidth  variant="contained" sx={{textTransform:'none'}}>Start Subscription</Button>
              </CardActions>
              <Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Access to 12,000+ top courses</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Certification prep</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}> Goal-focused recommendations</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>AI-powered coding exercises</Typography>
</Box>
            </Card>
          </Grid>

          {/* Card 2 */}
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 ,minHeight:630}}>
              <CardContent>
              <Typography variant="h5" fontWeight="bold" sx={{          fontFamily: 'Georgia, Times New Roman, Times, serif',
}}>Team Plan</Typography>
    
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">For your team</Typography>
                <Box sx={{mt:2, display: 'flex', alignItems: 'center', fontSize: '0.7rem', color: 'text.secondary' }}>
  <PersonSharpIcon />
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.3rem' }}>2 to 20 people</Typography>
</Box>
                <Typography variant="body1" sx={{ mt: 2,fontWeight:'bold' }}>
                $2,000 a month per user
                </Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">Billed annually. Cancel anytime.</Typography>
              </CardContent>
              <CardActions>
                <Button fullWidth  variant="contained" sx={{textTransform:'none'}}>Start Subscription</Button>
              </CardActions>
              <Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Access to 12,000+ top courses</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Certification prep</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}> Goal-focused recommendations</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>AI-powered coding exercises</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Analytics and adoption reports</Typography>
</Box>

            </Card>
          </Grid>

          {/* Card 3 */}
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3, minHeight:630 }}>
              <CardContent>
                <Typography variant="h5" fontWeight="bold" sx={{fontFamily: 'Georgia, Times New Roman, Times, serif',
}}>Enterprise Plan</Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">For your whole organization</Typography>
                <Box sx={{mt:2, display: 'flex', alignItems: 'center', fontSize: '0.7rem', color: 'text.secondary' }}>
  <PersonSharpIcon />
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.3rem' }}>More than 20 people</Typography>
</Box>
                <Typography variant="body1" sx={{ mt: 2,fontWeight:'bold' }}>
                Contact sales for pricing
                </Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">Cancel anytime.</Typography>
              </CardContent>
              <CardActions>
                <Button fullWidth  variant="contained" sx={{textTransform:'none'}}>Request a demo</Button>
              </CardActions>

              <Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Access to 12,000+ top courses</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Certification prep</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}> Goal-focused recommendations</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>AI-powered coding exercises</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Advanced analytics and insights</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>
  Dedicated customer success team</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Customizable content</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Hands-on tech training with add-on</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>Strategic implementation services with add-on</Typography>
</Box>

            </Card>
          </Grid>

        </Grid>
      </Box>
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button variant="outlined" sx={{ textTransform: 'none' }}>
          Compare plans and features
        </Button>
      </Box>

      <Companies />
      <Footer />
    </div>
  );
}

export default PlansPricing;
