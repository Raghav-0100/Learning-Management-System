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

    <Box sx={{ flexGrow: 1 }}>

                    <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
                      Account
                    </Typography>
                    <Typography variant="h8" gutterBottom>
                    Edit your account settings & change your password here.
                    </Typography>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      value={profile.email}
                      onChange={handleInputChange}
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="password"
                      name="password"
                      value={profile.password}
                      onChange={handleInputChange}
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="newpassword"
                      name="newpassword"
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



