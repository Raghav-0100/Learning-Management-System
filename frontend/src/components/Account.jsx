import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert,
  InputAdornment,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";
import { useTranslation } from "react-i18next";

function Account() {
  const [profile, setProfile] = useState({
    email: "",
    password: "",
    newpassword: "",
  });
  const {t,i18n} =useTranslation();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSaveChanges = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5002/user/change-password",
        {
          currentPassword: profile.password,
          newPassword: profile.newpassword,
        },
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Password Updated", response.data);
      setShowSuccess(true);
    } catch (error) {
      console.error("Password change failed", error.response?.data || error);
      setErrorMessage(
        error.response?.data?.error || "Failed to change password"
      );
      setShowError(true);
    }
  };

  return (
    // <Box sx={{ flexGrow: 1, fontFamily: "Inter, sans-serif", p: 4 }}>
      <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              p: 3,
              maxWidth: 600,
              margin: '0 auto',
              // border: '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: '#f8f9fa',
              fontFamily: 'Inter, sans-serif',
              border:'none',
              outline:'none'
            }}
            >
      <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", ml: 2 ,fontFamily: 'Georgia, Times New Roman, Times, serif',
          color:'#202040'}}>
         {t('Account.title1')}
      </Typography>
      <Typography variant="body1" sx={{ color: "#666", ml: 3, mb: 2 }}>
      {t('Account.title2')}
      </Typography>

      <TextField
        fullWidth
        label=   {t('Account.title7')}
        name="email"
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
        label=  {t('Account.title3')}
        name="password"
        type="password"
        size="small"
        value={profile.password}
        onChange={handleInputChange}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label=  {t('Account.title4')}
        name="newpassword"
        type="password"
        size="small"
        value={profile.newpassword}
        onChange={handleInputChange}
        sx={{ mb: 2 }}
      />

      <Button
        variant="contained"
        onClick={handleSaveChanges}
        sx={{ backgroundColor: "#6d28d2" }}
      >
       {t('Account.title5')}
      </Button>

      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert onClose={() => setShowSuccess(false)} severity="success">
        {t('Account.title6')}
        </Alert>
      </Snackbar>

      <Snackbar
        open={showError}
        autoHideDuration={4000}
        onClose={() => setShowError(false)}
      >
        <Alert onClose={() => setShowError(false)} severity="error">
          {errorMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Account;
