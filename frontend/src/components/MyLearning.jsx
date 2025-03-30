import React from "react";
import { Typography, Box, Tab, Tabs } from "@mui/material";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AllCourses from "./AllCourses";
import MyLists from "./MyLists";
import Wishlist from "./Wishlist";
import Certifications from "./Certifications";
import Archived from "./Archived";
import Learningtools from "./Learningtools";

function MyLearning() {
    const [value, setValue] = React.useState(0); 

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <div>
            <Navbar />
            <Box sx={{ background: "#1c1c1c", color: "white", p: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
                    My Learning
                </Typography>

                {/* Tabs Navigation */}
                <Tabs
                    value={value}
                    onChange={handleChange}
                    sx={{ mb: 2 }}
                    TabIndicatorProps={{ sx: { backgroundColor: "white" } }}
                >
                    <Tab label="All Courses" sx={{ color: "white", textTransform: "none" }} />
                    <Tab label="My Lists" sx={{ color: "white", textTransform: "none" }} />
                    <Tab label="Wishlist" sx={{ color: "white", textTransform: "none" }} />
                    <Tab label="Certifications" sx={{ color: "white", textTransform: "none" }} />
                    <Tab label="Archived" sx={{ color: "white", textTransform: "none" }} />
                    <Tab label="Learning tools" sx={{ color: "white", textTransform: "none" }} />
                </Tabs>
            </Box>

            {/* Rendering Content Based on Tab Selection */}
            <Box sx={{ minHeight: "60vh" }}>
                {value === 0 && <AllCourses />}
                {value === 1 && <MyLists />}
                {value === 2 && <Wishlist />}
                {value === 3 && <Certifications />}
                {value === 4 && <Archived />}
                {value === 5 && <Learningtools />}
            </Box>

            <Footer />
        </div>
    );
}

export default MyLearning;
