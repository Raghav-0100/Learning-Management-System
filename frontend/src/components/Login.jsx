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

function Login() {
  const [Login, setLogin] = useState({
    identifier:'',
    password: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setLogin({ ...Login, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log('Login Successfully', Login);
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
          Login with email
        </Typography>

        <TextField
          fullWidth
          label="Either Username or Email"
          name="identifier"
          value={Login.identifier}
          onChange={handleChange}
          style={{ marginBottom: '1rem' }}
        />
        <TextField
          fullWidth
          label="Password"
          name="password"
          value={Login.password}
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
          Login
        </Button>
      </Paper>
    </div>

    <Snackbar
      open={showSuccess}
      autoHideDuration={3000}
      onClose={() => setShowSuccess(false)}
    >
      <Alert severity="success" style={{ width: '100%' }}>
        Login successfully!
      </Alert>
    </Snackbar>

    <Footer />
  </div>
  )
}

export default Login






