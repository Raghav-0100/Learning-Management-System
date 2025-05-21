import React, { useState } from 'react';
import axios from 'axios';
import { Box, Button, TextField, Typography, IconButton, Stack ,Alert,Snackbar} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useTranslation } from 'react-i18next';

const AddCourseContent = () => {
  const { courseId } = useParams();  
  const navigate = useNavigate();
  const {t,i18n}=useTranslation();    
  const [alert, setAlert] = useState({ open: false, message: '', severity: 'success' });

  const [sections, setSections] = useState([
    {
      title: '',
      duration: '',
      lectures: [{ title: '', duration: '', resource: false }]
    }
  ]);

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
      await axios.post(`http://localhost:5002/coursecontent/add/${courseId}`, {
        sections,  
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`, 
        }
      });
   
      setAlert({ open: true, message: 'Course content added successfully!', severity: 'success' });
      navigate(`/gotocourse/${courseId}`); 
    } catch (err) {
      console.error('Failed to add course content:', err);
      setAlert({ open: false, message: 'Course content not added successfully!', severity: 'Failed' });

    }
  };

  return (
    <>
      <Navbar />
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" mb={2}>{t('coursecontent.title1')}</Typography>

        {sections.map((section, sectionIndex) => (
          <Box key={sectionIndex} sx={{ mb: 4, p: 2, border: '1px solid #ccc', borderRadius: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={2}>
              <TextField
                label={t('coursecontent.title2')}
                value={section.title}
                onChange={(e) => handleSectionChange(sectionIndex, 'title', e.target.value)}
                fullWidth
                size="small"

              />
              <TextField
                label={t('coursecontent.title3')}
                value={section.duration}
                onChange={(e) => handleSectionChange(sectionIndex, 'duration', e.target.value)}
                fullWidth
                size="small"
              />
              <IconButton onClick={() => removeSection(sectionIndex)}>
                <DeleteIcon />
              </IconButton>
            </Stack>

            <Typography variant="h6" mb={1}>{t('coursecontent.title4')}</Typography>
            {section.lectures.map((lecture, lectureIndex) => (
              <Stack direction="row" spacing={2} key={lectureIndex} mb={1}>
                <TextField
                  label={t('coursecontent.title5')}
                  value={lecture.title}
                  onChange={(e) => handleLectureChange(sectionIndex, lectureIndex, 'title', e.target.value)}
                  fullWidth
                  size="small"

                />
                <TextField
                  label={t('coursecontent.title6')}
                  value={lecture.duration}
                  onChange={(e) => handleLectureChange(sectionIndex, lectureIndex, 'duration', e.target.value)}
                  fullWidth
                  size="small"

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
            {t('coursecontent.title7')}
            </Button>
          </Box>
        ))}

        <Button
          onClick={addSection}
          startIcon={<AddIcon />}
          variant="outlined"
          sx={{ mb:8 }}
        >
          {t('coursecontent.title8')}
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{mb:8,ml:5}}
        >
          {t('coursecontent.title9')}
        </Button>
      </Box>

     <Snackbar
   open={alert.open}
   autoHideDuration={3000}
   onClose={() => setAlert({ ...alert, open: false })}
 >
   <Alert severity={alert.severity} onClose={() => setAlert({ ...alert, open: false })}>
   {alert.message}
 </Alert>
 </Snackbar> 
      <Footer />
    </>
  );
};

export default AddCourseContent;
