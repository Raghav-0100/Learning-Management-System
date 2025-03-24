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
      <Box sx={{ p: 6, display: "flex", justifyContent: "center", mt: 2 }}>
        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-start",
            width: 800,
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
                <Typography variant="h6" gutterBottom>
                  Edit Profile
                </Typography>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={profile.name}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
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
                  label="Phone"
                  name="phone"
                  value={profile.phone}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Bio"
                  name="bio"
                  value={profile.bio}
                  multiline
                  rows={3}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
                <Button variant="contained" onClick={handleSaveChanges} sx={{backgroundColor: "#6d28d2"}}>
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
