import React,{useState} from "react";
import { Typography, Box, Tab, Tabs } from "@mui/material";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AllCourses from "./AllCourses";
import MyLists from "./MyLists";
import Wishlist from "./Wishlist";
import Certifications from "./Certifications";
import Archived from "./Archived";
import { useTranslation } from "react-i18next";

function MyLearning() {
    const [value, setValue] = React.useState(0); 
    const {t,i18n}=useTranslation();

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <div>
            <Navbar />
            <Box sx={{ background: "#1c1c1c", color: "white", p: 3, fontFamily: "Inter, sans-serif" }}>
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
                    {t('Learn.title1')}
                </Typography>

                <Tabs
                    value={value}
                    onChange={handleChange}
                    sx={{ mb: 2 }}
                    variant="scrollable"
                    scrollButtons="auto"
                    allowScrollButtonsMobile
                    TabIndicatorProps={{ sx: { backgroundColor: "white" } }}
                >
                    <Tab label={t('Learn.title2')} sx={{ color: "white", textTransform: "none",fontFamily:"Inter,san-serif" }} />
                    <Tab label={t('Learn.title3')} sx={{ color: "white", textTransform: "none" ,fontFamily:"Inter,san-serif"}} />
                    <Tab label={t('Learn.title4')} sx={{ color: "white", textTransform: "none" ,fontFamily:"Inter,san-serif"}} />
                    <Tab label={t('Learn.title5')} sx={{ color: "white", textTransform: "none" ,fontFamily:"Inter,san-serif"}} />
                    <Tab label={t('Learn.title6')} sx={{ color: "white", textTransform: "none" ,fontFamily:"Inter,san-serif"}} />
                </Tabs>
            </Box>

            <Box sx={{ minHeight: "60vh" , fontFamily: "Inter, sans-serif"}}>
                {value === 0 && <AllCourses />}
                {value === 1 && <MyLists />}
                {value === 2 && <Wishlist />}
                {value === 3 && <Certifications />}
                {value === 4 && <Archived />}
            </Box>

            <Footer />
        </div>
    );
}

export default MyLearning;
