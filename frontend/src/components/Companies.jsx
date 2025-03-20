import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';

const Companies = () => {
  return (
    <Box sx={{ backgroundColor: '#f7f9fa', py: 4 }}>
      <Container>
        <Typography variant="body1" color="text.secondary" align="center" gutterBottom>
          Trusted by over 14,400 companies and millions of learners around the world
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