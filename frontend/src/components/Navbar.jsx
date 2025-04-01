import * as React from 'react';
import { Link } from 'react-router-dom';
import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import Stack from '@mui/material/Stack';
import Badge, { badgeClasses } from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
import UdemyBusiness from './NavbarLinks/UdemyBusiness.jsx';
import Courses from './NavbarLinks/Courses.jsx';
import Explore from './NavbarLinks/Explore.jsx';
import PlansPricing from './NavbarLinks/PlansPricing.jsx';
import TeachOnUdemy from './NavbarLinks/TeachOnUdemy.jsx';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import Cart from "./Shoppincart.jsx";
import Mylearning from "./MyLearning.jsx";
import { Popover } from '@mui/material';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';


const banners = [
  { id: 1, image: "https://s.udemycdn.com/browse_components/billboard/fallback_banner_image_udlite.jpg" },
  { id: 2, image: "https://img-c.udemycdn.com/notices/web_carousel_slide/image/7cf3ac87-6438-4c2f-9d7a-e7b5467d5105.png" },
  { id: 3, image: "https://s.udemycdn.com/browse_components/billboard/fallback_banner_image_udlite.jpg" },
];

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: '100%',
  fontFamily: 'Inter, sans-serif',
  border: '1px solid black',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'black',
  fontFamily: 'Inter, sans-serif',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  fontFamily: 'Inter, sans-serif',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    [theme.breakpoints.up('sm')]: {
      width: '12ch',
      '&:focus': {
        width: '15ch',
      },
    },
  },
}));

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

const pages = [
  { name: 'Explore', path: '/explore' },
  { name: 'Courses', path: '/courses' },
  { name: 'Plans & Pricing', path: '/plans-pricing' },
  { name: 'TeachOnUdemy', path: '/teach-on-udemy' },
  { name: 'UdemyBusiness', path: '/udemy-business' },
  { name: 'My learning', path: '/Mylearning' }
];

const settings = [
  { name: 'Profile', path: '/Profile' },
  { name: 'Account', path: '/Account' }
];


const servicesData = {
  "Design": ["UI/UX", "Logo Design", "Banner Design", "Graphic Design"],
  "Development": ["Web Development", "App Development", "React.js", "Node.js"],
  "Marketing": ["SEO", "Email Marketing", "Social Media", "Ads"],
  "Writing": ["Blog Writing", "Copywriting", "Technical Writing", "Proofreading"],
  "Video & Animation": ["Video Editing", "2D Animation", "3D Animation", "Explainers"],
  "Music & Audio": ["Voice Over", "Music Production", "Mixing & Mastering", "Podcast Editing"],
  "Business": ["Virtual Assistant", "Data Entry", "Market Research", "Business Plans"],
  "AI Services": ["Chatbot Dev", "Data Annotation", "AI Training", "Model Tuning"],
  "Lifestyle": ["Fitness Coaching", "Cooking Lessons", "Life Coaching", "Meditation"],
  "Tech Support": ["IT Support", "Troubleshooting", "Remote Help", "Cloud Setup"]
};


function Navbar() {
  const [anchorExplore, setAnchorExplore] = React.useState(null);
  const [hoveredCategory, setHoveredCategory] = React.useState(null);
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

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

  React.useEffect(() => {

    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box sx={{ fontFamily: 'Inter, sans-serif' }}>
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: 'white',
        boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
        width: '100%',
        left: 0,
        right: 0,
        top: 0,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <Toolbar disableGutters sx={{ px: 2 }}>
        <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
  
        <Typography
          variant="h6"
          noWrap
          component="a"
          href="/"
          sx={{
            mr: 2,
            display: { xs: 'none', md: 'flex' },
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            letterSpacing: '.2rem',
            color: 'inherit',
            textDecoration: 'none',
          }}
        >
          <img
            src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy-inverted.svg"
            alt="Udemy logo"
            style={{ backgroundColor: 'black', padding: '4px', borderRadius: '4px' }}
          />
          LMS
        </Typography>
  

        <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
          <IconButton
            size="large"
            onClick={handleOpenNavMenu}
            color="inherit"
          >
            <MenuIcon />
          </IconButton>
          <Menu
            id="menu-appbar"
            anchorEl={anchorElNav}
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            sx={{ display: { xs: 'block', md: 'none' } }}
          >
            {pages.map((page) => (
              <MenuItem key={page.name} onClick={handleCloseNavMenu}>
                <Typography sx={{ textAlign: 'center', fontFamily: 'Inter, sans-serif' }}>
                  {page.name}
                </Typography>
              </MenuItem>
            ))}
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
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            letterSpacing: '.2rem',
            color: 'inherit',
            textDecoration: 'none',
          }}
        >
          LMS
        </Typography>
  
        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } , fontFamily:"Inter,san-serif" }}>
        {pages.map((page) => {
  if (page.name !== 'Explore') {
    return (
      <Link key={page.name} to={page.path} style={{ textDecoration: 'none' }}>
        <Button
          onClick={handleCloseNavMenu}
          sx={{
            my: 2,
            color: 'black',
            display: 'block',
            textTransform: 'none',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          {page.name}
        </Button>
      </Link>
    );
  }

  return (
    <div key="Explore" onMouseLeave={() => setHoveredCategory(null)}>
      <Button
        onMouseEnter={(e) => setAnchorExplore(e.currentTarget)}
        sx={{
          my: 2,
          color: 'black',
          display: 'block',
          textTransform: 'none',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        Explore
      </Button>

      <Popover
        open={Boolean(anchorExplore)}
        anchorEl={anchorExplore}
        onClose={() => setAnchorExplore(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        PaperProps={{ onMouseLeave: () => setAnchorExplore(null) }}
      >
        <Box sx={{ display: 'flex' }}>
          <Box sx={{ width: 200., fontFamily:"Inter,san-serif" }}>
            {Object.keys(servicesData).map((category) => (
            <Box
            key={category}
            onMouseEnter={() => setHoveredCategory(category)}
            sx={{
              px: 2,
              py: 1,
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.85rem', 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              '&:hover': { backgroundColor: '#6d28d2', color: 'white' }, 
            }}
          >
            {category}
            <KeyboardArrowRightIcon sx={{ fontSize: 16, ml: 1 }} /> 
          </Box>
          
            ))}
          </Box>

          {hoveredCategory && (
            <Box sx={{ width: 200, borderLeft: '1px solid #ddd' , fontFamily:"Inter,san-serif"}}>
              {servicesData[hoveredCategory].map((subItem) => (
                <Box
                  key={subItem}
                  sx={{
                    px: 2,
                    py: 1,
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.85rem', 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    '&:hover': { backgroundColor: '#6d28d2', color: 'white' }, 
                  }}
                >
                 {subItem} 
                    {/* <KeyboardArrowRightIcon sx={{ fontSize: 16, ml: 1 }} />  */}
                  </Box>
                  ))}
                </Box>
                )}
             </Box>
            </Popover>
           </div>
          );
       })}
        </Box>
  
    
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search for anything…"
            inputProps={{ 'aria-label': 'search' }}
          />
        </Search>
  
        <IconButton component={Link} to="/Cart">
          <ShoppingCartIcon fontSize="small" />
          <CartBadge color="primary" overlap="circular" />
        </IconButton>
  
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            component={Link}
            to="/Login"
            sx={{
              color: "#6d28d2",
              backgroundColor: "white",
              fontFamily: 'Inter, sans-serif',
              fontWeight: "bold",
              borderColor: "#6d28d2",
              '&:hover': {
                borderColor: "#6d28d2"
              }
            }}
          >
            Log in
          </Button>
  
          <Button
            variant="outlined"
            component={Link}
            to="/Signup"
            sx={{
              color: "white",
              backgroundColor: "#6d28d2",
              fontFamily: 'Inter, sans-serif',
              fontWeight: "bold"
            }}
          >
            Sign up
          </Button>
  
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="User" src="/static/images/avatar/2.jpg" />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: '45px' }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
              anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              {settings.map((setting) => (
                <MenuItem key={setting.name} onClick={handleCloseUserMenu}>
                  <Link
                    to={setting.path}
                    style={{
                      textDecoration: 'none',
                      color: 'inherit',
                      width: '100%',
                      display: 'block',
                      textAlign: 'center',
                      fontFamily: 'Inter, sans-serif'
                    }}
                  >
                    <Typography>{setting.name}</Typography>
                  </Link>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Stack>
      </Toolbar>
    </AppBar>
  </Box>
  
  );
}

export default Navbar;
