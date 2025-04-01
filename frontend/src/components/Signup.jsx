import React, { useState } from 'react';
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
import {Link} from 'react-router-dom';
import Login from './Login';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import AppleIcon from '@mui/icons-material/Apple';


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
            Sign up with email
          </Typography>

<FormGroup>
  <FormControlLabel
    control={<Checkbox defaultChecked />}
    label={
      <Typography variant="body2" sx={{ fontFamily: 'Inter, sans-serif', color: '#666',mr:8 }}>
        Send me special offers and learning tips
      </Typography>
    }
  />
</FormGroup>


          <TextField
            fullWidth
            label="Full Name"
            name="Username"
            value={Signup.Username}
            onChange={handleChange}
            sx={{ marginBottom: '1rem', fontFamily: 'Inter, sans-serif' }}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={Signup.email}
            onChange={handleChange}
            sx={{ marginBottom: '1rem', fontFamily: 'Inter, sans-serif' }}
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            value={Signup.password}
            onChange={handleChange}
            sx={{ marginBottom: '1rem', fontFamily: 'Inter, sans-serif' }}
          />

          <Button
            variant="contained"
            onClick={handleSave}
            sx={{
              color: 'white',
              backgroundColor: '#6d28d2',
              paddingLeft: '10px',
              fontWeight: 'bold',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Signup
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
    Other Sign in options
    </Typography>
   </Divider>


<Link to='https://www.google.com/'><GoogleIcon sx={{mr:3}}/></Link>
<Link to='https://www.facebook.com/'><FacebookIcon sx={{mr:2}}/></Link>
<Link to='https://www.apple.com/in/'><AppleIcon sx={{ml:1}}/></Link>
  
            <Typography   variant="body2"
                      gutterBottom
                      sx={{ fontFamily: 'Inter, sans-serif', fontWeight: 'bold',mt:2,mr:7,ml:8 }}>
                    Already have an account?
                    <Link to='/Login'>Log in</Link>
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
