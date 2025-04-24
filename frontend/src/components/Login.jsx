import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
  Typography,
  Paper,
  TextField,
  Button,
  Snackbar,
  Alert,
  Divider
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import AppleIcon from '@mui/icons-material/Apple';

function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const navigateTo = useNavigate();

  const validateForm = (data) => {
    const errors = {};

    if (!data.identifier.trim()) {
      errors.identifier = 'Email or Username is required';
    }

    if (!data.password) {
      errors.password = 'Password is required';
    } else if (data.password.length < 6) {
      errors.password = 'Password must be at least 6 characters long';
    }

    return errors;
  };

  
  const handleLogin = async (e) => {
    e.preventDefault();
  
    const formData = { identifier, password };
    const formErrors = validateForm(formData);
  
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
  
    try {
      console.log("Sending login request with:", formData);
  
      const { data } = await axios.post(
        'http://localhost:5002/user/Login',
        {
          identifier,
          password,
        },
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
  
      console.log("Login response data:", data);
      console.log("JWT Token received:", data.token);
  
      if (data.token) {
        localStorage.setItem('token', data.token);
        console.log("Token stored in localStorage:", localStorage.getItem("token"));
      } else {
        console.warn("Token was not received in response.");
      }
  
    
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
        console.log("User stored in localStorage:", localStorage.getItem("user"));
      }
  
      toast.success(data.message || 'User logged in successfully');
      setShowSuccess(true);
      setIdentifier('');
      setPassword('');
      navigateTo('/');
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      const errorMessage = error.response?.data?.errors || 'User login failed';
      toast.error(errorMessage);
    }
  };
  
  

  const handleLogin1 = () => {
    window.open("http://localhost:5002/auth/google", "_self");
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '3rem',
          gap: '3rem',
          marginBottom: '2rem',
        }}
      >
        <img
          alt="Login Illustration"
          src="https://frontends.udemycdn.com/components/auth/desktop-illustration-x1.webp"
          style={{ width: '350px', height: 'auto', objectFit: 'cover' }}
        />

        <Paper
          elevation={3}
          sx={{ padding: '2rem', width: '400px', textAlign: 'center' }}
        >
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
            Log in to continue your
          </Typography>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
            learning journey
          </Typography>

          <TextField
            fullWidth
            label="Either Username or Email"
            name="identifier"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            sx={{ marginBottom: '1rem' }}
          />
          {errors.identifier && (
            <Typography color="error" variant="body2" mb={1}>
              {errors.identifier}
            </Typography>
          )}

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ marginBottom: '1rem' }}
          />
          {errors.password && (
            <Typography color="error" variant="body2" mb={1}>
              {errors.password}
            </Typography>
          )}

          <Button
            variant="contained"
            onClick={handleLogin}
            fullWidth
            sx={{
              color: 'white',
              backgroundColor: '#6d28d2',
              fontWeight: 'bold',
              mt: 1,
              mb: 2,
              textTransform:'none',
            }}
          >
            Login
          </Button>

          <Divider
            sx={{
              mt: 3,
              mb: 3,
              '&::before, &::after': {
                borderColor: '#ccc',
              },
            }}
          >
            <Typography variant="body2" sx={{ color: '#666' }}>
              Other login options
            </Typography>
          </Divider>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
          <Link  onClick={handleLogin1}>
  <GoogleIcon  />
</Link>

            <Link to="https://www.facebook.com/">
              <FacebookIcon />
            </Link>
            <Link to="https://www.apple.com/in/">
              <AppleIcon />
            </Link>
          </div>

          <Typography
            variant="body2"
            gutterBottom
            sx={{ mt: 3, fontWeight: 'bold' }}
          >
            Don't have an account? <Link to="/Signup">Sign up</Link>
          </Typography>
        </Paper>
      </div>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          Login successfully!
        </Alert>
      </Snackbar>

      <Footer />
    </div>
  );
}

export default Login;









    


