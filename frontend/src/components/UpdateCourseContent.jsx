import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Button, TextField, Typography, IconButton, Stack, Snackbar, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const UpdateCourseContent = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [sections, setSections] = useState([]);
  const [alert, setAlert] = useState({ open: false, message: '', severity: 'success' }); // ✅ Add this line

  useEffect(() => {
    fetchExistingContent();
  }, [courseId]);

  const fetchExistingContent = async () => {
    try {
      const res = await axios.get(`http://localhost:5002/coursecontent/${courseId}`);
      setSections(res.data.sections || []);
    } catch (err) {
      console.error('Failed to fetch existing course content:', err);
      setAlert({ open: true, message: 'Failed to load course content', severity: 'error' });
    }
  };

  const handleSectionChange = (index, field, value) => {
    const newSections = [...sections];
    newSections[index][field] = value;
    setSections(newSections);
  };

  const handleLectureChange = (sectionIndex, lectureIndex, field, value) => {
    const newSections = [...sections];
    newSections[sectionIndex].lectures[lectureIndex][field] = value;
    setSections(newSections);
  };

  const addSection = () => {
    setSections([
      ...sections,
      { title: '', duration: '', lectures: [{ title: '', duration: '', resource: false }] }
    ]);
  };

  const removeSection = (index) => {
    const newSections = sections.filter((_, i) => i !== index);
    setSections(newSections);
  };

  const addLecture = (sectionIndex) => {
    const newSections = [...sections];
    newSections[sectionIndex].lectures.push({ title: '', duration: '', resource: false });
    setSections(newSections);
  };

  const removeLecture = (sectionIndex, lectureIndex) => {
    const newSections = [...sections];
    newSections[sectionIndex].lectures = newSections[sectionIndex].lectures.filter((_, i) => i !== lectureIndex);
    setSections(newSections);
  };

  const handleSubmit = async () => {
    try {
      await axios.put(`http://localhost:5002/coursecontent/update/${courseId}`, { sections }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setAlert({ open: true, message: 'Course updated successfully!', severity: 'success' });
      setTimeout(() => navigate(`/gotocourse/${courseId}`), 1000); // ✅ small delay for smooth transition
    } catch (err) {
      console.error('Failed to update course content:', err);
      setAlert({ open: true, message: 'Failed to update content', severity: 'error' });
    }
  };

  return (
    <>
      <Navbar />
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" mb={2}>Update Course Content</Typography>

        {sections.map((section, sectionIndex) => (
          <Box key={sectionIndex} sx={{ mb: 4, p: 2, border: '1px solid #ccc', borderRadius: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={2}>
              <TextField
                label="Section Title"
                value={section.title}
                onChange={(e) => handleSectionChange(sectionIndex, 'title', e.target.value)}
                fullWidth
              />
              <TextField
                label="Section Duration"
                value={section.duration}
                onChange={(e) => handleSectionChange(sectionIndex, 'duration', e.target.value)}
                fullWidth
              />
              <IconButton onClick={() => removeSection(sectionIndex)}>
                <DeleteIcon />
              </IconButton>
            </Stack>

            <Typography variant="h6" mb={1}>Lectures</Typography>
            {section.lectures.map((lecture, lectureIndex) => (
              <Stack direction="row" spacing={2} key={lectureIndex} mb={1}>
                <TextField
                  label="Lecture Title"
                  value={lecture.title}
                  onChange={(e) => handleLectureChange(sectionIndex, lectureIndex, 'title', e.target.value)}
                  fullWidth
                />
                <TextField
                  label="Lecture Duration"
                  value={lecture.duration}
                  onChange={(e) => handleLectureChange(sectionIndex, lectureIndex, 'duration', e.target.value)}
                  fullWidth
                />
                <IconButton onClick={() => removeLecture(sectionIndex, lectureIndex)}>
                  <DeleteIcon />
                </IconButton>
              </Stack>
            ))}
            <Button
              onClick={() => addLecture(sectionIndex)}
              startIcon={<AddIcon />}
              sx={{ mt: 1 }}
            >
              Add Lecture
            </Button>
          </Box>
        ))}

        <Button onClick={addSection} startIcon={<AddIcon />} variant="outlined" sx={{ mb: 8 }}>
          Add Section
        </Button>

        <Button variant="contained" onClick={handleSubmit} sx={{ mb: 8, ml: 5 }}>
          Save Updated Content
        </Button>
      </Box>

      <Snackbar
        open={alert.open}
        autoHideDuration={3000}
        onClose={() => setAlert({ ...alert, open: false })}
      >
        <Alert
          severity={alert.severity}
          onClose={() => setAlert({ ...alert, open: false })}
        >
          {alert.message}
        </Alert>
      </Snackbar>

      <Footer />
    </>
  );
};

export default UpdateCourseContent;
