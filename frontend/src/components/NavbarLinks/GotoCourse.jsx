import React, { useState } from 'react';
import {
  Box,
  Typography,
  Drawer,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Stack,
  Tabs,
  Tab,
  Checkbox,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import Footer from '../Footer';
import Navbar from '../Navbar';
import InnerNavbar from './InnerNavbar'; 
import QandA from './QandA';

const sectionsData = [
  {
    title: 'Section 1: Day 1 - Beginner - Working with Variables in Python to Manage Data',
    duration: '1hr 12min',
    lectures: [
      { title: 'Intro to Python Variables', duration: '5min' },
      { title: 'Install Python & IDE Setup', duration: '8min' },
      { title: 'Code Example: Variables Practice', duration: '10min' },
    ],
  },
  {
    title: 'Section 2: Day 2 - Beginner - Understanding Data Types and How to Use Them',
    duration: '58min',
    lectures: [
      { title: 'Day 2 Goals: what we will make by the end of the day', duration: '2min', resource: true },
      { title: 'Python Primitive Data Types', duration: '8min' },
      { title: 'Quiz 2: Data Types Quiz', duration: '—' },
      { title: 'Type Error, Type Checking and Type Conversion', duration: '14min' },
      { title: 'Mathematical Operations in Python', duration: '10min' },
      { title: 'Coding Exercise 4: BMI Calculator', duration: '—' },
      { title: 'Number Manipulation and F Strings in Python', duration: '9min' },
    ],
  },
  {
    title: 'Section 3: Day 3 - Beginner - Understanding Data Types and How to Use Them',
    duration: '58min',
    lectures: [
      { title: 'Day 2 Goals: what we will make by the end of the day', duration: '2min', resource: true },
      { title: 'Python Primitive Data Types', duration: '8min' },
      { title: 'Quiz 2: Data Types Quiz', duration: '—' },
      { title: 'Type Error, Type Checking and Type Conversion', duration: '14min' },
      { title: 'Mathematical Operations in Python', duration: '10min' },
      { title: 'Coding Exercise 4: BMI Calculator', duration: '—' },
      { title: 'Number Manipulation and F Strings in Python', duration: '9min' },
    ],
  },
  {
    title: 'Section 4: Day 4 - Beginner - Understanding Data Types and How to Use Them',
    duration: '58min',
    lectures: [
      { title: 'Day 2 Goals: what we will make by the end of the day', duration: '2min', resource: true },
      { title: 'Python Primitive Data Types', duration: '8min' },
      { title: 'Quiz 2: Data Types Quiz', duration: '—' },
      { title: 'Type Error, Type Checking and Type Conversion', duration: '14min' },
      { title: 'Mathematical Operations in Python', duration: '10min' },
      { title: 'Coding Exercise 4: BMI Calculator', duration: '—' },
      { title: 'Number Manipulation and F Strings in Python', duration: '9min' },
    ],
  },
  {
    title: 'Section 5: Day 5 - Beginner - Understanding Data Types and How to Use Them',
    duration: '58min',
    lectures: [
      { title: 'Day 2 Goals: what we will make by the end of the day', duration: '2min', resource: true },
      { title: 'Python Primitive Data Types', duration: '8min' },
      { title: 'Quiz 2: Data Types Quiz', duration: '—' },
      { title: 'Type Error, Type Checking and Type Conversion', duration: '14min' },
      { title: 'Mathematical Operations in Python', duration: '10min' },
      { title: 'Coding Exercise 4: BMI Calculator', duration: '—' },
      { title: 'Number Manipulation and F Strings in Python', duration: '9min' },
    ],
  },
  {
    title: 'Section 6: Day 6 - Beginner - Understanding Data Types and How to Use Them',
    duration: '58min',
    lectures: [
      { title: 'Day 2 Goals: what we will make by the end of the day', duration: '2min', resource: true },
      { title: 'Python Primitive Data Types', duration: '8min' },
      { title: 'Quiz 2: Data Types Quiz', duration: '—' },
      { title: 'Type Error, Type Checking and Type Conversion', duration: '14min' },
      { title: 'Mathematical Operations in Python', duration: '10min' },
      { title: 'Coding Exercise 4: BMI Calculator', duration: '—' },
      { title: 'Number Manipulation and F Strings in Python', duration: '9min' },
    ],
  },
  {
    title: 'Section 7: Day 7 - Beginner - Understanding Data Types and How to Use Them',
    duration: '58min',
    lectures: [
      { title: 'Day 2 Goals: what we will make by the end of the day', duration: '2min', resource: true },
      { title: 'Python Primitive Data Types', duration: '8min' },
      { title: 'Quiz 2: Data Types Quiz', duration: '—' },
      { title: 'Type Error, Type Checking and Type Conversion', duration: '14min' },
      { title: 'Mathematical Operations in Python', duration: '10min' },
      { title: 'Coding Exercise 4: BMI Calculator', duration: '—' },
      { title: 'Number Manipulation and F Strings in Python', duration: '9min' },
    ],
  },
  {
    title: 'Section 8: Day 8 - Beginner - Understanding Data Types and How to Use Them',
    duration: '58min',
    lectures: [
      { title: 'Day 2 Goals: what we will make by the end of the day', duration: '2min', resource: true },
      { title: 'Python Primitive Data Types', duration: '8min' },
      { title: 'Quiz 2: Data Types Quiz', duration: '—' },
      { title: 'Type Error, Type Checking and Type Conversion', duration: '14min' },
      { title: 'Mathematical Operations in Python', duration: '10min' },
      { title: 'Coding Exercise 4: BMI Calculator', duration: '—' },
      { title: 'Number Manipulation and F Strings in Python', duration: '9min' },
    ],
  },
];

const tabContent = {
  0: (
    <Typography variant="body2" mt={2}>
      Master Python by building 100 projects in 100 days. Learn data science, automation, build websites, games and apps!
    </Typography>
  ),
  1: <QandA/>,
  2: <Typography mt={2}>Your saved notes will appear here.</Typography>,
  3: <Typography mt={2}>Stay tuned for announcements from the instructor.</Typography>,
  4: <Typography mt={2}>Read reviews from other students here.</Typography>,
  5: <Typography mt={2}>Downloadable tools and resources.</Typography>,
};

const GotoCourse = () => {
  const [checkedLectures, setCheckedLectures] = useState({});
  const [selectedTab, setSelectedTab] = useState(0);

  const handleToggle = (sectionIndex, lectureIndex) => {
    const key = `${sectionIndex}-${lectureIndex}`;
    setCheckedLectures((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div>
      <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#0f172a', pt: '64px' }}>
      <InnerNavbar  />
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
            >
              <Tab label="Overview" />
              <Tab label="Q&A" />
              <Tab label="Notes" />
              <Tab label="Announcements" />
              <Tab label="Reviews" />
              <Tab label="Learning tools" />
            </Tabs>

            <Divider sx={{ my: 2 }} />

            {tabContent[selectedTab]}

            {selectedTab === 0 && (
              <Stack direction="row" spacing={3} mt={3}>
                <Typography variant="body2">
                  ⭐ 4.7{' '}
                  <span style={{ color: '#6b7280' }}>
                    360,419 ratings
                  </span>
                </Typography>
                <Typography variant="body2">1,541,045 Students</Typography>
                <Typography variant="body2">56.5 hours Total</Typography>
              </Stack>
            )}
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
      boxSizing: 'border-box',
      bgcolor: '#f8fafc',
      top: '77px', 
      height: 'calc(100vh - 64px)', 
      position: 'fixed', 
      overflowY: 'auto', 
      p: 2,
    },
  }}
>
  <Typography variant="h6" sx={{ mb: 2 }}>
    Course content
  </Typography>
  <Divider />

  {sectionsData.map((section, sectionIndex) => (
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
                  primary={
                    <Typography variant="body2">
                      {lecture.title}
                    </Typography>
                  }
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




