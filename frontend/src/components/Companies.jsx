import React,{useState} from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

const Companies = () => {
  const {t,i18n}=useTranslation();
  return (
    <Box sx={{ backgroundColor: '#f7f9fa', py: 4 }}>
      <Container>
        <Typography variant="body1" color="text.secondary" align="center" gutterBottom>
          {t('Hello')}
        </Typography>
        <Grid container spacing={4} justifyContent="center" alignItems="center">
          <Grid item><img src="https://s.udemycdn.com/partner-logos/v4/nasdaq-dark.svg" alt="Nasdaq" height="44" /></Grid>
          <Grid item><img src="https://s.udemycdn.com/partner-logos/v4/volkswagen-dark.svg" alt="Volkswagen" height="44" /></Grid>
          <Grid item><img src="https://s.udemycdn.com/partner-logos/v4/box-dark.svg" alt="Box" height="44" /></Grid>
          <Grid item><img src="https://s.udemycdn.com/partner-logos/v4/netapp-dark.svg" alt="NetApp" height="44" /></Grid>
          <Grid item><img src="https://s.udemycdn.com/partner-logos/v4/eventbrite-dark.svg" alt="Eventbrite" height="44" /></Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Companies; 