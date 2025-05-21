import React, { useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Paper,
  TextField,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import { useTranslation } from "react-i18next";

function Subscriptions() {
  const {t,i18n}=useTranslation();
  return (
    <div>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold",fontFamily: 'Georgia, Times New Roman, Times, serif',
          color:'#202040' }}>
            {t('Sub.title1')}
        </Typography>
        <Typography variant="body1" gutterBottom >
        {t('Sub.title2')}
        </Typography>

        <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", mt:5 }}>
        {t('Sub.title3')}
        </Typography>

          <Box
                sx={{
                  width: '100%',
                  maxWidth: 1000,
                  maxHeight:'100%',
                  height: 200,
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Inter, sans-serif'
                }}
              >
              
                  <img
    
                    alt=  {t('Sub.title4')}
                    style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '8px' }}
                  />
            
              </Box>


        </div>
  )
}

export default Subscriptions