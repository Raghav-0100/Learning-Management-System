import React, { useState } from 'react';
import axios from "axios";
import { toast } from 'react-toastify';
import {
  Typography,
  Paper,
  TextField,
  Button,
  Snackbar,
  Alert,
  Divider,
  FormGroup,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import Navbar from './Navbar';
import Footer from './Footer';
import {Link,useNavigate} from 'react-router-dom';
import Login from './Login';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import AppleIcon from '@mui/icons-material/Apple';
import { useTranslation } from 'react-i18next';


function Signup() {
  const [username, setUserName] = useState("");
    const { t, i18n } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const navigateTo = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = { username, email, password };
    const formErrors = validateForm(formData);
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    try {
      const lang = localStorage.getItem('language') || 'en';
      
      const { data } = await axios.post(
        "http://localhost:5002/user/Signup?lang=${lang}",
        {
          username,
          email,
          password,
        },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            'Accept-Language': lang
          },
        }
      );

      toast.success('User registered successfully');
      navigateTo("/Login");
      setUserName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.errors || 'User registration failed');

    }
  };

  

  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = (data) => {
    const errors = {};

    if (!data.username.trim()) {
      errors.username = 'Username is required';
    } else if (data.username.length < 4) {
      errors.username = 'Username must be at least 3 characters long';
    }

    if (!data.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      errors.email = 'Email is invalid';
    }

    if (!data.password) {
      errors.password = 'Password is required';
    } else if (data.password.length <5 ) {
      errors.password = 'Password must be at least 6 characters long';
    }

    return errors;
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
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <img
          alt="Signup Illustration"
          src="https://frontends.udemycdn.com/components/auth/desktop-illustration-x1.webp"
          style={{
            width: '350px',
            height: 'auto',
            objectFit: 'cover',
          }}
        />

        <Paper
          elevation={3}
          sx={{
            padding: '2rem',
            width: '400px',
            textAlign: 'center',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          <Typography
            variant="h5"
            gutterBottom
            sx={{ fontWeight: 'bold', fontFamily: 'Inter, sans-serif' }}
          >
            {t('Sign up with email')}
          </Typography>

<FormGroup>
  <FormControlLabel
    control={<Checkbox defaultChecked />}
    label={
      <Typography variant="body2" sx={{ fontFamily: 'Inter, sans-serif', color: '#666',mr:8 }}>
        {t('Send me special offers and learning tips')}
      </Typography>
    }
  />
</FormGroup>
          <TextField
            fullWidth
            label={t('Full Name')}
            name="Username"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            sx={{ marginBottom: '1rem', fontFamily: 'Inter, sans-serif' }}
          />
              {errors.username && (
            <Typography color="error" variant="body2" mb={1}>
             {errors.username}
           </Typography>
              )}
          <TextField
            fullWidth
            label={t('Email')}
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ marginBottom: '1rem', fontFamily: 'Inter, sans-serif' }}
          />
              {errors.email && (
                  <Typography color="error" variant="body2" mb={1}>
                  {errors.email}
                  </Typography>
              )}
          <TextField
            fullWidth
            label={t('Password')}
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ marginBottom: '1rem', fontFamily: 'Inter, sans-serif',  fontSize:'10 rem' }}
          />
              {errors.password && (
                <Typography color="error" variant="body2" mb={1}> 
                {errors.password}
                </Typography>
              )}
          <Button
            variant="contained"
            onClick={handleRegister}
            fullWidth
            sx={{
              color: 'white',
              backgroundColor: '#6d28d2',
              paddingLeft: '10px',
              fontWeight: 'bold',
              fontFamily: 'Inter, sans-serif',
              textTransform:'none',
            }}
          >
            {t('Signup')}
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
        <Typography
        variant="body2"
        sx={{
      fontFamily: 'Inter, sans-serif',
      color: '#666',
    }}
    >
    {t('Other Sign in options')}
    </Typography>
   </Divider>


   <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
          <Link  onClick={handleLogin1}>
  <GoogleIcon  />
</Link>

<Link to='https://www.facebook.com/'><FacebookIcon/></Link>
<Link to='https://www.apple.com/in/'><AppleIcon /></Link>
  
  </div>
            <Typography   variant="body2"
                      gutterBottom
                      sx={{ fontFamily: 'Inter, sans-serif', fontWeight: 'bold',mt:2,mr:7,ml:4 }}>
                    {t('Already have an account?')}<Link to='/Login'>{t('Log in')}</Link>
                      </Typography>
                
        </Paper>
      </div>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert
          severity="success"
          sx={{ width: '100%', fontFamily: 'Inter, sans-serif' }}
        >
          Signup successfully!
        </Alert>
      </Snackbar>

      <Footer />
    </div>
  );
}

export default Signup;