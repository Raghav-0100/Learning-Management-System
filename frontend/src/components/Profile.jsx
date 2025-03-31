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
  Tabs,
  Tab,
  MenuItem,
  FormControl,
  Select,
  InputLabel,
} from "@mui/material";
import PropTypes from "prop-types";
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
    name: "",
    email: "",
    bio: "",
    phone: "",
  });

  const [language, setLanguage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const handleChange = (event) => setLanguage(event.target.value);
  const handleTabChange = (event, newValue) => setTabValue(newValue);
  const handleInputChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSaveChanges = () => {
    console.log("Profile Saved:", profile);
    setShowSuccess(true);
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />
      <Box
        sx={{
          p: 6,
          display: "flex",
          justifyContent: "center",
          mt: 2,
          width: "100%",
          fontFamily: "Inter, sans-serif"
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
            fontFamily: "Inter, sans-serif"
          }}
        >
         
          <Box sx={{ width: 200, textAlign: "center" ,fontFamily: "Inter, sans-serif"}}>
            <Avatar
              alt={profile.name || "User"}
              src="https://www.pngmart.com/files/23/Profile-PNG-Photo.png"
              sx={{ width: 80, height: 80, margin: "0 auto", mb: 1 }}
            />
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 ,fontFamily:"Inter,san-serif"}}>
              {profile.name || "Username"}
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
                fontFamily:"Inter,san-serif"
              }}
            >
              <Tab label="Profile" {...a11yProps(0)} />
              <Tab label="Photo" {...a11yProps(1)} />
              <Tab label="Account Security" {...a11yProps(2)} />
              <Tab label="Subscriptions" {...a11yProps(3)} />
            </Tabs>
          </Box>

       
          <Box sx={{ flexGrow: 1,  fontFamily: "Inter, sans-serif"}}>
            <TabPanel value={tabValue} index={0}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" , ml:40,fontFamily:"Inter,san-serif"}}>
                Public profile
              </Typography>
              <Typography variant="body1" sx={{ color: "#666", mb: 3 ,ml:34,fontFamily:"Inter,san-serif"}}>
                Add information about yourself
              </Typography>

              <Box
                component="form"
                sx={{
                  "& .MuiTextField-root": { width: "40ch" },
                }}
                noValidate
                autoComplete="off"
              >
                <Typography variant="body1" gutterBottom sx={{ mt: 5, mb: 1 ,fontWeight:"bold",fontFamily:"Inter,san-serif"}}>
                  Basics:
                </Typography>

                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  size="small"
                  value={profile.name}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  size="small"
                  value={profile.email}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Headline"
                  name="phone"
                  size="small"
                  value={profile.phone}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <Typography variant="body2" sx={{ color: "#666", mb: 2 }}>
                  Add a professional headline like "Instructor at Udemy".
                </Typography>

                <TextField
                  fullWidth
                  label="Bio"
                  name="bio"
                  size="small"
                  value={profile.bio}
                  multiline
                  rows={3}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <Typography variant="body2" sx={{ color: "#666", mb: 2,fontFamily:"Inter,san-serif" }}>
                  Links and coupon codes are not permitted in this section.
                </Typography>

                <FormControl sx={{ minWidth: 120, mb: 2 }} size="small">
                  <InputLabel id="language-select-label">Language</InputLabel>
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
              </Box>
              <Button
                  variant="contained"
                  onClick={handleSaveChanges}
                  sx={{ backgroundColor: "#6d28d2", mb: 8,mr:20 }}
                >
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
              <PaymentMethods />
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
          Profile saved successfully!
        </Alert>
      </Snackbar>

      <Footer />
    </div>
  );
};

export default Profile;
