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
import EditIcon from '@mui/icons-material/Edit';
import InputAdornment from "@mui/material/InputAdornment";


function Account() {
    const [profile, setProfile] = useState({
        email: "",
        password: "",
        newpassword: "",
      });
    
      const [showSuccess, setShowSuccess] = useState(false);
      const [tabValue, setTabValue] = useState(0);
    
      const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
      };
    
      const handleInputChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
      };
    
      const handleSaveChanges = () => {
        console.log("Profile Saved:", profile);
        setShowSuccess(true);
      };

  return (
    <div>

    <Box sx={{ flexGrow: 1,  fontFamily: 'Inter, sans-serif' }}>

                    <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", ml:33 }}>
                      Account
                    </Typography>
                      <Typography variant="body1" sx={{ color: '#666', ml:12,mb:2 }}>
                          Edit your account settings & change your password here.
                       </Typography>
    <TextField
    fullWidth
      label="Email"
      name="email"
      id="outlined-size-small"
      defaultValue="Small"
      size="small"
      value={profile.email}
      onChange={handleInputChange}
      sx={{ mb: 2 }}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <EditIcon />
          </InputAdornment>
        ),
      }}
    />
                    <TextField
                      fullWidth
                      label="Enter current password"
                      name="password"
                      id="outlined-size-small"
                      defaultValue="Small"
                      size="small"
                      value={profile.password}
                      onChange={handleInputChange}
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="Enter new password"
                      name="newpassword"
                      id="outlined-size-small"
                      defaultValue="Small"
                      size="small"
                      value={profile.newpassword}
                      onChange={handleInputChange}
                      sx={{ mb: 2 }}
                    />
                      
                    <Button variant="contained" onClick={handleSaveChanges} sx={{backgroundColor: "#6d28d2"}}>
                      Change Password
                    </Button>
</Box>
  </div>
  )
}

export default Account



