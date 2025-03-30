import React from "react";
import { Typography, Box, Grid, Card, CardMedia, Button, TextField } from "@mui/material";

function AllCourses() {
    return (
        <Box sx={{ background: "#FFFFFF", color: "black", p: 4 }}> {/* Changed background to white */}
            {/* Filters & Search */}
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <Button variant="outlined" sx={{ color: "#6d28d2", borderColor: "#6d28d2", mr: 2 }}>
                    Recently Accessed
                </Button>
                <Button variant="outlined" sx={{ color: "#6d28d2", borderColor: "#6d28d2", mr: 2 }}>
                    Categories
                </Button>
                <Button variant="outlined" sx={{ color: "#6d28d2", borderColor: "#6d28d2", mr: 2 }}>
                    Progress
                </Button>
                <TextField
                    placeholder="Search my courses"
                    variant="outlined"
                    size="small"
                    sx={{ background: "#F0F0F0", borderRadius: 1, ml: "auto" }}
                />
            </Box>

            {/* Course Thumbnails */}
            <Grid container spacing={3}>
                {[1, 2, 3, 4].map((course, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card sx={{ background: "#F9F9F9" }}> {/* Light gray background */}
                            <CardMedia
                                component="img"
                                height="150"
                                image={`https://via.placeholder.com/300x150?text=Course+${index + 1}`}
                                alt="Course Thumbnail"
                            />
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}

export default AllCourses;