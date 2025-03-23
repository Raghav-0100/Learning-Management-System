import React, { useState } from 'react';
import {
  Box,
  Typography,
  Avatar,
  Paper,
  TextField,
  Button,
  Snackbar,
  Alert
} from '@mui/material';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    bio: '',
    phone: '',
    memberSince: 'Jan 2024'
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log('Saved Profile:', profile);
    setShowSuccess(true);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4, width: 400, textAlign: 'center' }}>
        <Avatar
          alt={profile.name || 'User'}
          src="https://www.pngmart.com/files/23/Profile-PNG-Photo.png"
          sx={{ width: 100, height: 100, margin: '0 auto', mb: 2 }}
        />
        <Typography variant="h5" gutterBottom>
          Edit Profile
        </Typography>

        <TextField
          fullWidth
          label="Full Name"
          name="name"
          value={profile.name}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          label="Email"
          name="email"
          value={profile.email}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          label="Phone"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          label="Bio"
          name="bio"
          value={profile.bio}
          multiline
          rows={3}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <Button variant="contained" onClick={handleSave}>
          Save Changes
        </Button>
      </Paper>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          Profile saved successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Profile;
