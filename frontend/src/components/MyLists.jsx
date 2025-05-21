import React,{useState} from "react";
import { Typography, Box, Link } from "@mui/material";
import { useTranslation } from "react-i18next";

function MyLists() {
    const {t,i18n}=useTranslation();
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
                    {t('Learn.title7')}
                </Typography>
                <Typography variant="body1">
                    <Link href="#" sx={{ color: "#6a1b9a", fontWeight: "bold", textDecoration: "none",fontFamily:"Inter,san-serif" }}>
                    {t('Learn.title8')}
                    </Link>{" "}
                    {t('Learn.title9')}
                </Typography>
            </Box>
        </Box>
    );
}

export default MyLists;
