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
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Photo from "./Photo";
import Subscriptions from "./Subscriptions";
import PaymentMethods from "./PaymentMethods";
import Account from "./Account";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { MenuItem, FormControl, Select, InputLabel } from "@mui/material";


function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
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
    name: "",
    email: "",
    bio: "",
    phone: "",
  });

  const [language, setLanguage] = useState("");

  const handleChange = (event) => {
    setLanguage(event.target.value);
  };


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
      <Navbar/>
     {/* <Box sx={{ p: 6, display: "flex", justifyContent: "center", mt: 2 }}> */}
      <Box sx={{ p: 6, display: "flex", justifyContent: "center", mt: 2, width: "100%" }}>

        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-start",
            width: 1000,
             height:600,
            gap: 4,
          }}
        >
          <Box sx={{ flexShrink: 0, textAlign: "center" }}>
            <Avatar
              alt={profile.name || "User"}
              src="https://www.pngmart.com/files/23/Profile-PNG-Photo.png"
              sx={{ width: 120, height: 120, margin: "0 auto", mb: 2 }}
            />
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              {profile.name || "Username"}
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: "flex" }}>
            <Tabs
              orientation="vertical"
              variant="scrollable"
              value={tabValue}
              onChange={handleTabChange}
              aria-label="Profile Tabs"
              sx={{ borderRight: 1, borderColor: "divider", minWidth: 150 }}
            >
              <Tab label="Profile" {...a11yProps(0)} />
              <Tab label="Photo" {...a11yProps(1)} />
              <Tab label="Account Security" {...a11yProps(2)} />
              <Tab label="Subscriptions" {...a11yProps(3)} />
            </Tabs>

            <Box sx={{ flexGrow: 1 }}>
              <TabPanel value={tabValue} index={0}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" ,ml:35}}>
                Public profile 
                </Typography>
                      <Typography variant="body1" sx={{ color: '#666',ml:29 }}>
                                      Add information about yourself
                                       </Typography>
           
             
                <Box
      component="form"
      sx={{ '& .MuiTextField-root': {  width: '40ch' } }}
      noValidate
      autoComplete="off"
    >
     <Typography variant="h11" gutterBottom sx={{mt:7,mb:3, fontWeight:"bold"}}>
                Basics:
                </Typography>
<div>
        <TextField
          fullWidth
          label="Full Name"
          id="outlined-size-small"
          defaultValue="Small"
          size="small"
          name="name"
          value={profile.name}
          onChange={handleInputChange}
          sx={{ mb: 2 ,mt:2}}
        />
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
                />
  
                <TextField
                  fullWidth
                  label="Headline"
                  name="Headline"
                  id="outlined-size-small"
                  defaultValue="Small"
                  size="small"
                  value={profile.phone}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
<Typography 
  variant="body1" 
  sx={{ color: '#666', mb: 2, fontSize: '0.875rem' }}>
  Add a professional headline like, "Instructor at Udemy" or "Architect."
</Typography>

                <TextField
                  fullWidth
                  label="Bio"
                  name="bio"
                  id="outlined-size-small"
                  defaultValue="Small"
                  size="small"
                  value={profile.bio}
                  multiline
                  rows={3}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
                <Typography 
  variant="body1" 
  sx={{ color: '#666', mb: 2, fontSize: '0.875rem' }}>
    Links and coupon codes are not permitted in this section.
</Typography>
            
        </div>
        </Box>
     
      <FormControl sx={{ mr: 30, minWidth: 120 }} size="small">
      <InputLabel id="demo-select-small-label">Language</InputLabel>
        <Select

          labelId="language-select-label"
          id="language-select"
          
          value={language}
          onChange={handleChange}
        >
          <MenuItem value="English">English</MenuItem>
          <MenuItem value="Hindi">Hindi</MenuItem>
          <MenuItem value="Punjabi">Punjabi</MenuItem>
          <MenuItem value="Japanese">Japanese</MenuItem>
          <MenuItem value="Spanish">Spanish</MenuItem>
        </Select>
      </FormControl>

      <Button variant="contained" onClick={handleSaveChanges} sx={{backgroundColor: "#6d28d2", mt:4,mr:40}}>
                  Save Changes
                </Button>
              </TabPanel>

              <TabPanel value={tabValue} index={1}>
                <Photo />
              </TabPanel>
              <TabPanel value={tabValue} index={2}>
                <Account />
              </TabPanel>
              <TabPanel value={tabValue} index={3}>
                <Subscriptions />
              </TabPanel>
              <TabPanel value={tabValue} index={4}>
               <PaymentMethods/>
              </TabPanel>
            </Box>
          </Box>
        </Paper>
      </Box>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Profile saved successfully!
        </Alert>
      </Snackbar>
      <Footer/>

      

      
    </div>
  );
};

export default Profile;



