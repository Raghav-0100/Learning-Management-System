import React,{useState} from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { Button, Typography, Grid, Box, Card, CardContent, CardActions } from '@mui/material';
import Companies from '../Companies';
import PersonSharpIcon from '@mui/icons-material/PersonSharp';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import { useTranslation } from 'react-i18next';

function PlansPricing() {
  const {t,i18n}=useTranslation();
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
        {t('Plans.title1')}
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
        {t('Plans.title2')}
      </Typography>

      <Box sx={{ flexGrow: 1, px: 5 }}>
        <Grid container spacing={4} justifyContent="center">
       
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 ,minHeight:630}}>
              <CardContent>
                <Typography variant="h5" fontWeight="bold" sx={{fontFamily: 'Georgia, Times New Roman, Times, serif',
}}>{t('Plans.Card1.title1')}</Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">{t('Plans.Card1.title2')}</Typography>
                <Box sx={{mt:2, display: 'flex', alignItems: 'center', fontSize: '0.7rem', color: 'text.secondary' }}>
  <PersonSharpIcon />
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.3rem' }}>{t('Plans.Card1.title3')}</Typography>
</Box>
                <Typography variant="body1" sx={{ mt: 2,fontWeight:'bold' }}>
                {t('Plans.Card1.price')}
                </Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">{t('Plans.Card1.title4')}</Typography>
              </CardContent>
              <CardActions>
                <Button fullWidth  variant="contained" sx={{textTransform:'none'}}>{t('Plans.Card1.title5')}</Button>
              </CardActions>
              <Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card1.title6')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card1.title7')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card1.title8')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card1.title9')}</Typography>
</Box>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 ,minHeight:630}}>
              <CardContent>
              <Typography variant="h5" fontWeight="bold" sx={{ fontFamily: 'Georgia, Times New Roman, Times, serif',
}}>{t('Plans.Card2.title1')}</Typography>
    
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">{t('Plans.Card2.title2')}</Typography>
                <Box sx={{mt:2, display: 'flex', alignItems: 'center', fontSize: '0.7rem', color: 'text.secondary' }}>
  <PersonSharpIcon />
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.3rem' }}>2 to 20 {t('Plans.Card2.title3')}</Typography>
</Box>
                <Typography variant="body1" sx={{ mt: 2,fontWeight:'bold' }}>
                {t('Plans.Card2.price')}
                </Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">{t('Plans.Card2.title4')}</Typography>
              </CardContent>
              <CardActions>
                <Button fullWidth  variant="contained" sx={{textTransform:'none'}}>{t('Plans.Card2.title5')}</Button>
              </CardActions>
              <Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card2.title6')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card2.title7')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card2.title8')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card2.title9')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card2.title10')}</Typography>
</Box>

            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3, minHeight:630 }}>
              <CardContent>
                <Typography variant="h5" fontWeight="bold" sx={{fontFamily: 'Georgia, Times New Roman, Times, serif',
}}>{t('Plans.Card3.title1')}</Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">{t('Plans.Card3.title2')}</Typography>
                <Box sx={{mt:2, display: 'flex', alignItems: 'center', fontSize: '0.7rem', color: 'text.secondary' }}>
  <PersonSharpIcon />
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.3rem' }}>{t('Plans.Card3.title3')}</Typography>
</Box>
                <Typography variant="body1" sx={{ mt: 2,fontWeight:'bold' }}>
                {t('Plans.Card3.price')}
                </Typography>
                <Typography sx={{ fontSize: '0.7rem'}} color="text.secondary">{t('Plans.Card3.title4')}</Typography>
              </CardContent>
              <CardActions>
                <Button fullWidth  variant="contained" sx={{textTransform:'none'}}>{t('Plans.Card3.title5')}</Button>
              </CardActions>

              <Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card3.title6')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card3.title7')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card3.title8')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card3.title9')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card3.title10')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>
  {t('Plans.Card3.title11')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem' }}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card3.title12')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card3.title13')}</Typography>
</Box>
<Box sx={{mt:2, ml:1,display: 'flex', alignItems: 'center', fontSize: '0.7rem'}}>
              <CheckCircleOutlineOutlinedIcon/> 
  <Typography sx={{fontSize:'0.8rem',marginLeft: '0.7rem' }}>{t('Plans.Card3.title14')}</Typography>
</Box>

            </Card>
          </Grid>

        </Grid>
      </Box>
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button variant="outlined" sx={{ textTransform: 'none' }}>
          {t('Plans.button')}
        </Button>
      </Box>

      <Companies />
      <Footer />
    </div>
  );
}

export default PlansPricing;
