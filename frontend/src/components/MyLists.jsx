import React from "react";
import { Typography, Box, Link } from "@mui/material";

function MyLists() {
    return (
        <Box
            sx={{
                background: "white",
                minHeight: "60vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: "#1c1c1c",
                fontFamily:"Inter,san-serif"
            }}
        >
            <Box>
                <Typography variant="h6" sx={{ fontWeight: "bold",fontFamily:"Inter,san-serif" }}>
                    Organize and access your courses faster!
                </Typography>
                <Typography variant="body1">
                    <Link href="#" sx={{ color: "#6a1b9a", fontWeight: "bold", textDecoration: "none",fontFamily:"Inter,san-serif" }}>
                        Go to the All Courses tab
                    </Link>{" "}
                    to create a list.
                </Typography>
            </Box>
        </Box>
    );
}

export default MyLists;
