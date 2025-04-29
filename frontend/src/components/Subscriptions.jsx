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


function Subscriptions() {
  return (
    <div>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold",fontFamily: 'Georgia, Times New Roman, Times, serif',
          color:'#202040' }}>
            Subsriptions
        </Typography>
        <Typography variant="body1" gutterBottom >
        Manage your Udemy subscriptions
        </Typography>

        <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", mt:5 }}>
         Active Plans
        </Typography>

          <Box
                sx={{
                  width: '100%',
                  maxWidth: 600,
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
    
                    alt="You don’t have any Active subscriptions"
                    style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '8px' }}
                  />
            
              </Box>


        </div>
  )
}

export default Subscriptions