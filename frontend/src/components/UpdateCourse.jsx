import React, { useEffect, useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Paper,
  MenuItem,
  FormControl,
  InputLabel,
  Select
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";
import UploadImageField from "./UploadImageField1.jsx"; 

const predefinedCategories = [
  "Development",
  "Design",
  "Writing",
  "Marketing",
  "Video & Animation",
  "Music & Audio",
  "Business",
  "AI Services",
  "Lifestyle",
  "Tech Support"
];

function UpdateCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    title: "",
    instructor: "",
    rating: "",
    price: "",
    image: "",
    category: ""
  });

  const [newImageFile, setNewImageFile] = useState(null);

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    try {
      const res = await axios.get(`http://localhost:5002/courses/${id}`);
      setCourse(res.data.course);
    } catch (error) {
      console.error("Failed to fetch course:", error);
    }
  };

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    if (!course.category) {
      alert("Category is required");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data"
      };

      const dataToSend = new FormData();
      dataToSend.append("title", course.title);
      dataToSend.append("instructor", course.instructor);
      dataToSend.append("rating", course.rating);
      dataToSend.append("price", course.price);
      dataToSend.append("category", course.category);

      if (newImageFile) {
        dataToSend.append("image", newImageFile);
      }

      await axios.put(
        `http://localhost:5002/courses/update/${id}`,
        dataToSend,
        { headers }
      );

      navigate("/manage-courses");
    } catch (error) {
      console.error("Failed to update course:", error);
    }
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          margin: "3rem 2rem",
          gap: "3rem",
          flexWrap: "wrap"
        }}
      >
        <img
          alt="Update Illustration"
          src="https://frontends.udemycdn.com/components/auth/desktop-illustration-x1.webp"
          style={{
            width: "400px",
            height: "auto",
            objectFit: "cover",
            marginRight: "15px"
          }}
        />

        <div style={{ flex: 1, minWidth: 300, maxHeight: 600 }}>
          <Paper elevation={3} sx={{ p: 2, maxWidth: 500, ml: 10 }}>
            <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: "bold" }}>
              Update Course
            </Typography>

            <TextField
              fullWidth
              size="small"
              label="Title"
              name="title"
              value={course.title}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              size="small"
              label="Instructor"
              name="instructor"
              value={course.instructor}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              size="small"
              label="Rating"
              name="rating"
              type="number"
              value={course.rating}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              size="small"
              label="Price"
              name="price"
              type="number"
              value={course.price}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
       
       <UploadImageField newImageFile={newImageFile} setNewImageFile={setNewImageFile} />


            <FormControl fullWidth sx={{ mt: 2, mb: 2 }} size="small">
              <InputLabel>Category</InputLabel>
              <Select
                name="category"
                value={course.category}
                label="Category"
                onChange={handleChange}
              >
                {predefinedCategories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Button
              variant="contained"
              onClick={handleUpdate}
              fullWidth
              sx={{ textTransform: "none",mt:1,mr:20 ,mb:2}}
            >
              Update Course
            </Button>
          </Paper>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default UpdateCourse;
