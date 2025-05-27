import React, { useState, useEffect } from "react";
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
  useMediaQuery,
  useTheme,
} from "@mui/material";
import PropTypes from "prop-types";
import axios from "axios";

import Photo from "./Photo";
import Subscriptions from "./Subscriptions";
import Account from "./Account";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useTranslation } from "react-i18next";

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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [profile, setProfile] = useState({
    FullName: "",
    Email: "",
    Headline: "",
    Bio: "",
    Language: "English",
    image: "",
  });
  const {t,i18n}=useTranslation();
  const [profileId, setProfileId] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("http://localhost:5002/profile/me", {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        });
        const userProfile = data.profile;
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
      } catch (e) {
        console.error("Failed to fetch profile:", e);
      }
    }
    fetchProfile();
  }, []);

  const handleTabChange = (_, newValue) => setTabValue(newValue);
  const handleInputChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });
  const handleLanguageChange = (e) =>
    setProfile({ ...profile, Language: e.target.value });

  const handleSave = profileId ? updateProfile : createProfile;

  async function createProfile() {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.post(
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
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setShowSuccess(true);
      setProfileId(data.profile._id);
    } catch (e) {
      console.error("Failed to create profile:", e);
    }
  }

  async function updateProfile() {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5002/profile/update/${profileId}`,
        {
          FullName: profile.FullName,
          Email: profile.Email,
          Headline: profile.Headline,
          Bio: profile.Bio,
          language: profile.Language,
        },
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setShowSuccess(true);
    } catch (e) {
      console.error("Failed to update profile:", e);
    }
  }

  return (
    <>
      <Navbar />

      <Box
        sx={{
          p: 2,
          display: "flex",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            width: isMobile ? "100%" : 1000,
            p: isMobile ? 2 : 4,
            gap: 2,
          }}
        >
        
          <Box
            sx={{
              width: isMobile ? "100%" : 200,
              display: "flex",
              flexDirection: "column",      
              alignItems: "center",
              gap: 1,
            }}
          >
            <Avatar
              alt={profile.FullName || "User"}
              src={
                profile.image ||
                "https://www.pngmart.com/files/23/Profile-PNG-Photo.png"
              }
              sx={{
                width: 100,
                height: 100,
                mb: 1,
              }}
            />
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              {profile.FullName || "Username"}
            </Typography>

            <Tabs
              orientation="vertical"
              variant="scrollable"
              value={tabValue}
              onChange={handleTabChange}
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                borderRight: 1,
                borderColor: "divider",
                width: {md:'100%',sm:'80%',xs:'60%'},
                mt: 2,
              }}
            >
              {[t('UserProfile.title1'), t('UserProfile.title2'), t('UserProfile.title3'), t('UserProfile.title4')].map(
                (label, idx) => (
                  <Tab
                    key={label}
                    label={label}
                    {...a11yProps(idx)}
                    sx={{ textTransform: "none", fontSize: "0.9rem" }}
                  />
                )
              )}
            </Tabs>
          </Box>

          <Box sx={{ flexGrow: 1 }}>
            <TabPanel value={tabValue} index={0}>
              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  fontWeight: "bold",
                  fontFamily: "Georgia, Times, serif",
                  color: "#202040",
                  alignItems:'centre'
                }}
              >
                {t('Profile.title1')}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{alignItems:'centre',mb:0.5}}>
              {t('Profile.title2')}
              </Typography>

              <Box
                component="form"
                sx={{
                  "& .MuiTextField-root": { width: "100%", mb: 2 },
                  maxWidth: isMobile ? "100%" : "40ch",
                }}
                noValidate
                autoComplete="off"
              >
                <TextField
                  label= {t('Profile.title3')}
                  name="FullName"
                  size="small"
                  value={profile.FullName}
                  onChange={handleInputChange}
                />
                <TextField
                  label={t('Profile.title4')}
                  name="Email"
                  size="small"
                  value={profile.Email}
                  onChange={handleInputChange}
                />
                <TextField
                  label={t('Profile.title5')}
                  name="Headline"
                  size="small"
                  value={profile.Headline}
                  onChange={handleInputChange}
                />
                <TextField
                  label={t('Profile.title6')}
                  name="Bio"
                  size="small"
                  multiline
                  rows={3}
                  value={profile.Bio}
                  onChange={handleInputChange}
                />
                <FormControl fullWidth size="small">
                  <InputLabel id="language-select-label">
                  {t('Profile.title7')}
                  </InputLabel>
                  <Select
                    labelId="language-select-label"
                    value={profile.Language}
                    label="Language"
                    onChange={handleLanguageChange}
                  >
                    {["English", "Hindi", "Punjabi", "Japanese", "Spanish"].map(
                      (lang) => (
                        <MenuItem key={lang} value={lang}>
                          {lang}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </FormControl>

                <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                  <Button
                    variant="contained"
                    onClick={handleSave}      
                    sx={{ backgroundColor: "#6d28d2", flex: 1,  width: 120 }}
                  >
                    {profileId ? t('Profile.title8'): t('Profile.title9')}
                  </Button>
                </Box>
              </Box>
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
              <Photo profileId={profileId} onImageUpload={() => {}} />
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
    </>
  );
};

export default Profile;
