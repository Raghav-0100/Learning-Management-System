import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Drawer, Divider, List, ListItem,
  ListItemIcon, ListItemText, Accordion, AccordionSummary, AccordionDetails,
  Chip, Stack, Tabs, Tab, Checkbox
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import Footer from '../Footer';
import InnerNavbar from './InnerNavbar';
import QandA from './QandA';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const tabContent = {
  0: <Typography variant="body2" mt={2}>Welcome to the course overview!</Typography>,
  1: <QandA />,
  2: <Typography mt={2}>Your saved notes will appear here.</Typography>,
  3: <Typography mt={2}>Stay tuned for announcements from the instructor.</Typography>,
  4: <Typography mt={2}>Read reviews from other students here.</Typography>,
  5: <Typography mt={2}>Downloadable tools and resources.</Typography>,
};

const GotoCourse = () => {
  const { courseId } = useParams();
  const [sections, setSections] = useState([]);
  const [checkedLectures, setCheckedLectures] = useState({});
  const [selectedTab, setSelectedTab] = useState(0);

  const token = localStorage.getItem('token'); 

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await axios.get(`http://localhost:5002/coursecontent/${courseId}`);
        setSections(res.data.sections || []);
        console.log("content",res);
      } catch (err) {
        console.error('Failed to fetch course content:', err);
      }
    };

    const fetchProgress = async () => {
      try {
        const res = await axios.get(`http://localhost:5002/user/progress/${courseId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("progess",res);
        setCheckedLectures(res.data || {}); 
      } catch (err) {
        console.error('Failed to fetch course progress:', err);
      }
    };

    if (courseId) {
      fetchContent();
      fetchProgress();
    }
  }, [courseId, token]);

  const handleToggle = async (sectionIndex, lectureIndex) => {
    const key = `${sectionIndex}-${lectureIndex}`;
    const updatedCheckedLectures = {
      ...checkedLectures,
      [key]: !checkedLectures[key],
    };
    setCheckedLectures(updatedCheckedLectures);

    try {
      await axios.post(`http://localhost:5002/user/progress/${courseId}`, {
        checkedLectures: updatedCheckedLectures,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      console.error('Failed to save course progress:', err);
    }
  };

  return (
    <div>
      <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#0f172a', pt: '64px' }}>
        <InnerNavbar />

        <Box sx={{ flex: 1, p: 2, overflowY: 'auto' }}>
          <Box
            component="iframe"
            width="100%"
            height="500px"
            src=""
            title="YouTube video player"
            frameBorder="0"
            allowFullScreen
            sx={{ borderRadius: 2 }}
          />

          <Box sx={{ mt: 2, bgcolor: '#fff', p: 2, borderRadius: 2 }}>
            <Tabs
              value={selectedTab}
              onChange={(e, newVal) => setSelectedTab(newVal)}
              textColor="primary"
              indicatorColor="primary"
              variant="scrollable"
              scrollButtons="auto"
           sx={{textTransform:"none"}}
            >
              <Tab  sx={{textTransform:"none"}} label="Overview" />
              <Tab  sx={{textTransform:"none"}} label="Q&A" />
              <Tab  sx={{textTransform:"none"}} label="Notes" />
              <Tab  sx={{textTransform:"none"}} label="Announcements" />
              <Tab  sx={{textTransform:"none"}} label="Reviews" />
              <Tab  sx={{textTransform:"none"}} label="Learning tools" />
            </Tabs>

            <Divider sx={{ my: 2 }} />

            {tabContent[selectedTab]}
          </Box>
        </Box>
 
        <Drawer
          variant="permanent"
          anchor="right"
          sx={{
            width: 360,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: 360,
              bgcolor: '#f8fafc',
              top: '77px',
              height: 'calc(100vh - 64px)',
              overflowY: 'auto',
              p: 2,
            },
          }}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            Course content
          </Typography>
          <Divider />

          {sections.map((section, sectionIndex) => (
            <Accordion key={sectionIndex} defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">
                    {section.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {section.lectures.length} lectures | {section.duration}
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <List dense disablePadding>
                  {section.lectures.map((lecture, lectureIndex) => {
                    const key = `${sectionIndex}-${lectureIndex}`;
                    return (
                      <ListItem
                        key={key}
                        button
                        sx={{
                          mb: 1,
                          borderRadius: 1,
                          bgcolor: checkedLectures[key] ? '#e0f2f1' : 'transparent',
                        }}
                        onClick={() => handleToggle(sectionIndex, lectureIndex)}
                      >
                        <ListItemIcon sx={{ minWidth: 30 }}>
                          <Checkbox
                            edge="start"
                            checked={!!checkedLectures[key]}
                            tabIndex={-1}
                            disableRipple
                            size="small"
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={<Typography variant="body2">{lecture.title}</Typography>}
                          secondary={
                            <Stack direction="row" spacing={1} alignItems="center">
                              {lecture.duration && (
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <AccessTimeIcon sx={{ fontSize: 14 }} />
                                  <Typography variant="caption">{lecture.duration}</Typography>
                                </Stack>
                              )}
                              {lecture.resource && (
                                <Chip label="Resources" size="small" variant="outlined" />
                              )}
                            </Stack>
                          }
                        />
                      </ListItem>
                    );
                  })}
                </List>
              </AccordionDetails>
            </Accordion>
          ))}
        </Drawer>

      </Box>

      <Footer />
    </div>
  );
};

export default GotoCourse;
