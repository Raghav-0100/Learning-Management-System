import React from 'react'
import { Typography,Box,Tab,Tabs } from '@mui/material'
import Navbar from './Navbar'
import Footer from './Footer'
import PropTypes from 'prop-types';


function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;
  
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }
  
  CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };
  
  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

function MyLearning() {
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
      setValue(newValue);
    };

    
  return (
    <div>
     <Navbar/>
     <Box sx={{ mr: 10, mb: 10, background: "black", width: '100%' }}>
<Box  sx={{mb:2}}>
  <Typography variant="h4" sx={{ fontWeight: "bold", ml: 7, color: "white" }}>
    My Learning
  </Typography>

  <Box sx={{ borderBottom: 1, borderColor: 'divider', fontWeight: "bold", color: "white", ml:5 }}>
    <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
      <Tab label="All Courses" {...a11yProps(0)} sx={{ color: "white", fontWeight: "bold" }} />
      <Tab label="My Lists" {...a11yProps(1)} sx={{ color: "white", fontWeight: "bold" }} />
      <Tab label="Wishlist" {...a11yProps(2)} sx={{ color: "white", fontWeight: "bold" }} />
      <Tab label="Certifications" {...a11yProps(3)} sx={{ color: "white", fontWeight: "bold" }} />
      <Tab label="Archived" {...a11yProps(4)} sx={{ color: "white", fontWeight: "bold" }} />
      <Tab label="Learning Tools" {...a11yProps(5)} sx={{ color: "white", fontWeight: "bold" }} />
    </Tabs>
  </Box>

  <CustomTabPanel value={value} index={0}>
    Item One
  </CustomTabPanel>
  <CustomTabPanel value={value} index={1}>
    Item Two
  </CustomTabPanel>
  <CustomTabPanel value={value} index={2}>
    Item Three
  </CustomTabPanel>
  <CustomTabPanel value={value} index={3}>
    Item Four
  </CustomTabPanel>
  <CustomTabPanel value={value} index={4}>
    Item Five
  </CustomTabPanel>
  <CustomTabPanel value={value} index={5}>
    Item Six
  </CustomTabPanel>
</Box>
</Box>
            <Footer/>
    </div>
  )
}

export default MyLearning


