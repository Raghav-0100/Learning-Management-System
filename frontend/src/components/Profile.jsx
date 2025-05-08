import React, { useState,useEffect } from "react";
import {
  Box,
  Typography,
  Avatar,
  Paper,
  TextField,
  Button,
  Snackbar,
  Alert,
  Tabs,
  Tab,
  MenuItem,
  FormControl,
  Select,
  InputLabel,
} from "@mui/material";
import PropTypes from "prop-types";
import axios from "axios";

import Photo from "./Photo";
import Subscriptions from "./Subscriptions";
import PaymentMethods from "./PaymentMethods";
import Account from "./Account";
import Navbar from "./Navbar";
import Footer from "./Footer";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {value === index && (
        <Box sx={{ p: 3, fontFamily: "Inter, sans-serif" }}>{children}</Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}


const Profile = () => {
  const [profile, setProfile] = useState({
    FullName: "",
    Email: "",
    Headline: "",
    Bio: "",
    Language: "English",
  });
  const [profileId, setProfileId] = useState(null);


  const [showSuccess, setShowSuccess] = useState(false);
  const [tabValue, setTabValue] = useState(0);


  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5002/profile/me", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
  
      const userProfile = response.data.profile;
  
      if (userProfile) {
        setProfileId(userProfile._id);
        setProfile({
          FullName: userProfile.FullName,
          Email: userProfile.Email,
          Headline: userProfile.Headline,
          Bio: userProfile.Bio,
          Language: userProfile.language,
          image: userProfile.image, 
        });
      }
    } catch (error) {
      console.log("No profile found or failed to fetch:", error);
    }
  };
  
  useEffect(() => {
    fetchProfile();
  }, []);
  
  const handleTabChange = (event, newValue) => setTabValue(newValue);

  const handleInputChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleLanguageChange = (event) => {
    setProfile({ ...profile, Language: event.target.value });
  };

  const handleSaveChanges = () => {
    createProfile();
  };

  const handleSaveChanges1 = () => {
    updateProfile();
  };

  const createProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5002/profile/create",
        {
          FullName: profile.FullName,
          Email: profile.Email,
          Headline: profile.Headline,
          Bio: profile.Bio,
          language: profile.Language,
        },
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
  
   //   console.log("Profile created:", response.data);
      setShowSuccess(true);
      
 
      const savedProfile = response.data.profile;
      setProfileId(savedProfile._id);
      setProfile({
        FullName: savedProfile.FullName,
        Email: savedProfile.Email,
        Headline: savedProfile.Headline,
        Bio: savedProfile.Bio,
        Language: savedProfile.language,
      });
  
    } catch (error) {
      console.log("Failed to create profile", error);
    }
  };
  
  const updateProfile = async () => {
    if (!profileId) {
      console.warn(" No profile ID found. Cannot update.");
      return;
    }
  
    const updatedFields = {
      FullName: profile.FullName,
      Email: profile.Email,
      Headline: profile.Headline,
      Bio: profile.Bio,
      language: profile.Language,
    };
  
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `http://localhost:5002/profile/update/${profileId}`,
        updatedFields,
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
  
 //     console.log("Profile updated:", response.data);
      setShowSuccess(true);
  
      const updated = response.data.profile;
      setProfile({
        FullName: updated.FullName,
        Email: updated.Email,
        Headline: updated.Headline,
        Bio: updated.Bio,
        Language: updated.language,
      });
  
    } catch (error) {
      console.log("Failed to update profile", error);
    }
  };
  
  // p: 3,
  // display: "flex",
  // justifyContent: "center",
  // mt: 2,
  // width: "100%",

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />
      <Box
        sx={{
          p: 3,
          display: "flex",
          justifyContent: "center",
          mt: 2,
          width: "100%",
      mb:2
        }}
      >
 
        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-start",
            width: 1000,
            height: 600,
            gap: 4,
          }}
        >
    

          <Box sx={{ width: 200, textAlign: "center"  ,margin: '0 auto',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 3,
                    p: 3,
                   }}>
          <Avatar
  alt={profile.FullName || "User"}
  src={profile.image || "https://www.pngmart.com/files/23/Profile-PNG-Photo.png"}
  sx={{ width: 80, height: 80, margin: "0 auto", mb: 1 }}
/>

            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
              {profile.FullName || "Username"}
            </Typography>

            <Tabs
  orientation="vertical"
  variant="scrollable"
  value={tabValue}
  onChange={handleTabChange}
  aria-label="Profile Tabs"
  sx={{
    borderRight: 1,
    borderColor: "divider",
    width: "100%",
  }}
>
  <Tab
    label="Profile"
    {...a11yProps(0)}
    sx={{ textTransform: "none",
      fontSize: "0.9rem",      
     }}
  />
  <Tab
    label="Photo"
    {...a11yProps(1)}
    sx={{ textTransform: "none",
      fontSize: "0.9rem",    
     }}
  />
  <Tab
    label="Account Security"
    {...a11yProps(2)}
    sx={{ textTransform: "none",
      fontSize: "0.9rem",    
     }}
  />
  <Tab
    label="Subscriptions"
    {...a11yProps(3)}
    sx={{ textTransform: "none" ,
      fontSize: "0.9rem",    
    }}
  />
</Tabs>

          </Box>

          <Box sx={{ flexGrow: 1 }}>
            <TabPanel value={tabValue} index={0}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", ml: 40,fontFamily: 'Georgia, Times New Roman, Times, serif',
          color:'#202040' }}>
                Public profile
              </Typography>
              <Typography variant="body1" sx={{ color: "#666", mt: 1, ml: 34 }}>
                Add information about yourself
              </Typography>

              <Box
                component="form"
                sx={{ "& .MuiTextField-root": { width: "40ch" } }}
                noValidate
                autoComplete="off"
              >
                <Typography variant="body1" gutterBottom sx={{ fontWeight: "bold",mb:1 }}>
                  Basics:
                </Typography>

                <TextField
                  fullWidth
                  label="Full Name"
                  name="FullName"
                  size="small"
                  value={profile.FullName}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Email"
                  name="Email"
                  size="small"
                  value={profile.Email}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Headline"
                  name="Headline"
                  size="small"
                  value={profile.Headline}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <Typography variant="body2" sx={{ color: "#666", mb: 2 }}>
                  Add a professional headline like "Instructor at Udemy".
                </Typography>

                <TextField
                  fullWidth
                  label="Bio"
                  name="Bio"
                  size="small"
                  multiline
                  rows={3}
                  value={profile.Bio}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <Typography variant="body2" sx={{ color: "#666", mb: 2 }}>
                  Links and coupon codes are not permitted in this section.
                </Typography>

                <FormControl sx={{ minWidth: 120, mb: 2 }} size="small">
                  <InputLabel id="language-select-label">Language</InputLabel>
                  <Select
                    labelId="language-select-label"
                    id="language-select"
                    value={profile.Language}
                    onChange={handleLanguageChange}
                  >
                    <MenuItem value="English">English</MenuItem>
                    <MenuItem value="Hindi">Hindi</MenuItem>
                    <MenuItem value="Punjabi">Punjabi</MenuItem>
                    <MenuItem value="Japanese">Japanese</MenuItem>
                    <MenuItem value="Spanish">Spanish</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Button
                variant="contained"
                onClick={handleSaveChanges}
                sx={{ backgroundColor: "#6d28d2", mb: 8, mr: 20,textTransform:'none' }}
              >
                Create Profile
              </Button>

              <Button
                variant="contained"
                onClick={handleSaveChanges1}
                sx={{ backgroundColor: "#6d28d2", mb: 8, mr: 20,textTransform:'none' }}
              >
                Update Profile
              </Button>
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
            <Photo profileId={profileId} onImageUpload={fetchProfile} />
            </TabPanel>
            <TabPanel value={tabValue} index={2}>
              <Account />
            </TabPanel>
            <TabPanel value={tabValue} index={3}>
              <Subscriptions />
            </TabPanel>
          </Box>
        </Paper>
      </Box>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Profile saved/updated successfully!
        </Alert>
      </Snackbar>

      <Footer />
    </div>
  );
};

export default Profile;
