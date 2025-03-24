import React, { useState } from 'react';
import {
  Typography,
  Paper,
  TextField,
  Button,
  Snackbar,
  Alert
} from '@mui/material';
import Navbar from './Navbar';
import Footer from './Footer';

function Signup() {
  const [Signup, setSignup] = useState({
    Username: '',
    email: '',
    password: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setSignup({ ...Signup, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log('Signup Successfully', Signup);
    setShowSuccess(true);
  };

  return (
    <div>
      <Navbar />

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '3rem', gap: '3rem' , marginBottom:'2rem'}}>
        <img
          alt="Signup Illustration"
          src="https://frontends.udemycdn.com/components/auth/desktop-illustration-x1.webp"
          style={{
            width: '350px',
            height: 'auto',
            objectFit: 'cover',
          }}
        />

        <Paper elevation={3} style={{ padding: '2rem', width: '400px', textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>
            Sign up with email
          </Typography>

          <TextField
            fullWidth
            label="Full Name"
            name="Username"
            value={Signup.Username}
            onChange={handleChange}
            style={{ marginBottom: '1rem' }}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={Signup.email}
            onChange={handleChange}
            style={{ marginBottom: '1rem' }}
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            value={Signup.password}
            onChange={handleChange}
            style={{ marginBottom: '1rem' }}
          />

          <Button variant="contained" onClick={handleSave}
          sx={{
            color: "black",
            backgroundColor: "#6d28d2",
            paddingleft: '10px',
             fontWeight: "bold" 
          }}>
            Signup
          </Button>
        </Paper>
      </div>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert severity="success" style={{ width: '100%' }}>
          Signup successfully!
        </Alert>
      </Snackbar>

      <Footer />
    </div>
  );
}

export default Signup;
