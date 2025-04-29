import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  AppBar, Box, Toolbar, IconButton, Typography, Menu, Container,
  Avatar, Button, Tooltip, MenuItem
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ShareIcon from '@mui/icons-material/Share';
import AdbIcon from '@mui/icons-material/Adb';
import axios from 'axios';

function InnerNavbar() {
  const { courseId } = useParams();  // Get courseId from URL
  const [course, setCourse] = useState(null);
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axios.get(`http://localhost:5002/courses/all1/${courseId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });
  //      console.log("Fetched course for navbar:", res.data);
        setCourse(res.data);
      } catch (err) {
        console.error("Failed to fetch course:", err);
      }
    };
    if (courseId) {
      fetchCourse();
    }
  }, [courseId]);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <div>
      <AppBar
        sx={{
          backgroundColor: 'black',
          boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
          width: '100%',
          left: 0,
          right: 0,
          top: 0,
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="/"
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              <img
                src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy-inverted.svg"
                alt="Udemy logo"
                // style={{ backgroundColor: 'black', padding: '4px', borderRadius: '4px' }}
                style={{ height: '30px', backgroundColor: 'black', padding: '3px', borderRadius: '3px' }}
              />
            
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                aria-label="open drawer"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                keepMounted
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: 'block', md: 'none' } }}
              >
                {course && (
                  <MenuItem onClick={handleCloseNavMenu}>
                    <Typography textAlign="center" sx={{textTransform:'none'}}>{course.title}</Typography>
                  </MenuItem>
                )}
              </Menu>
            </Box>

            <Typography
              variant="h5"
              noWrap
              component="a"
              href="/"
              sx={{
                mr: 2,
                display: { xs: 'flex', md: 'none' },
                flexGrow: 1,
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
                <img
                src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy-inverted.svg"
                alt="Udemy logo"
                // style={{ backgroundColor: 'black', padding: '4px', borderRadius: '4px' }}
                style={{ height: '30px', backgroundColor: 'black', padding: '3px', borderRadius: '3px' }}
              />
            
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
              {course && (
                <Button
                  onClick={handleCloseNavMenu}
                  sx={{ fontWeight:'bold',my: 2, color: 'white', display: 'block' ,textTransform:'none'}}
                >
                  {course.title}
                </Button>
              )}
            </Box>

            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Open settings">
                <ShareIcon sx={{ mr: 2 }} />
                <MoreVertIcon />
              </Tooltip>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </div>
  );
}

export default InnerNavbar;
