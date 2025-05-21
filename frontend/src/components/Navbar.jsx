// import React,{ useState,useContext,useEffect } from 'react'
// import { Link,useNavigate} from 'react-router-dom';
// import { styled, alpha } from '@mui/material/styles';
// import AppBar from '@mui/material/AppBar';
// import Box from '@mui/material/Box';
// import Toolbar from '@mui/material/Toolbar';
// import IconButton from '@mui/material/IconButton';
// import Typography from '@mui/material/Typography';
// import InputBase from '@mui/material/InputBase';
// import MenuIcon from '@mui/icons-material/Menu';
// import SearchIcon from '@mui/icons-material/Search';
// import Menu from '@mui/material/Menu';
// import Container from '@mui/material/Container';
// import Avatar from '@mui/material/Avatar';
// import Button from '@mui/material/Button';
// import Tooltip from '@mui/material/Tooltip';
// import MenuItem from '@mui/material/MenuItem';
// import AdbIcon from '@mui/icons-material/Adb';
// import Stack from '@mui/material/Stack';
// import Badge, { badgeClasses } from '@mui/material/Badge';
// import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
// import { Popover } from '@mui/material';
// import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
// import axios from 'axios';
// import { useCart } from './CartContext'; 
// import { useTranslation } from 'react-i18next';


// const banners = [
//   { id: 1, image: "https://s.udemycdn.com/browse_components/billboard/fallback_banner_image_udlite.jpg" },
//   { id: 2, image: "https://img-c.udemycdn.com/notices/web_carousel_slide/image/7cf3ac87-6438-4c2f-9d7a-e7b5467d5105.png" },
//   { id: 3, image: "https://s.udemycdn.com/browse_components/billboard/fallback_banner_image_udlite.jpg" },
// ];

// const Search = styled('div')(({ theme }) => ({
//   position: 'relative',
//   p:1,
//   borderRadius: theme.shape.borderRadius,
//   backgroundColor: alpha(theme.palette.common.white, 0.15),
//   '&:hover': {
//     backgroundColor: alpha(theme.palette.common.white, 0.25),
//   },
//   marginLeft: 0,
//   width: '100%',
//   fontFamily: 'Inter, sans-serif',
//   border: '1px solid black',
//   [theme.breakpoints.up('sm')]: {
//     marginLeft: theme.spacing(1),
//     width: 'auto',
//   },
// }));


// const SearchIconWrapper = styled('div')(({ theme }) => ({
//   padding: theme.spacing(0, 2),
//   height: '100%',
//   position: 'absolute',
//   pointerEvents: 'none',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   color: 'black',
//   fontFamily: 'Inter, sans-serif',
// }));

// const StyledInputBase = styled(InputBase)(({ theme }) => ({
//   color: 'black',
//   fontSize:'0.9rem',
//   width: '100%',
//   fontFamily: 'Inter, sans-serif',
//   '& .MuiInputBase-input': {
//     padding: theme.spacing(1, 1, 1, 0),
//     paddingLeft: `calc(1em + ${theme.spacing(4)})`,
//     transition: theme.transitions.create('width'),
//     [theme.breakpoints.up('sm')]: {
//       width: '10ch',
//       '&:focus': {
//         width: '12ch',
//       },
//     },
//   },
// }));

// const CartBadge = styled(Badge)`
//   & .${badgeClasses.badge} {
//     top: -12px;
//     right: -6px;
//   }
// `;



// const pages = [
//   { key: 'pages.explore',       path: '/explore' },
//   { key: 'pages.courses',       path: '/courses' },
//   { key: 'pages.plansPricing',  path: '/plans-pricing' },
//   { key: 'pages.teach',         path: '/teach-on-udemy' },
//   { key: 'pages.manageCourses', path: '/manage-courses' },
//   { key: 'pages.myLearning',    path: '/Mylearning' },
// ]

// const settings = [
//   { key: 'settings.profile', path: '/Profile' },
//   { key: 'settings.logout',  path: '/' },
// ]

// const servicesData = [
//   {
//     key: 'categories.Design',
//     services: ['UI/UX', 'Logo Design', 'Banner Design', 'Graphic Design'],
//     path: '/category/all/Design',
//   },
//   {
//     key: 'categories.Development',
//     services: ['Web Development', 'App Development', 'React.js', 'Node.js'],
//     path: '/category/all/Development',
//   },
//   {
//     key: "categories.Marketing",
//     services:  ["SEO", "Email Marketing", "Social Media", "Ads"],
//     path: "/category/all/Marketing"
//   },
//   {
//     key: "categories.Writing",
//     services: ["Blog Writing", "Copywriting", "Technical Writing", "Proofreading"],
//     path: "/category/all/Writing"
//   },
//   {
//     key: "categories.Video & Animation",
//     services: ["Video Editing", "2D Animation", "3D Animation", "Explainers"],
//     path: "/category/all/VideoAnimation"
//   },
//   {
//     key: "categories.Music & Audio",
//     services: ["Voice Over", "Music Production", "Mixing & Mastering", "Podcast Editing"],
//     path: "/category/all/MusicAudio"
//   },
//   {
//     key: "categories.Business",
//     services: ["Virtual Assistant", "Data Entry", "Market Research", "Business Plans"],
//     path: "/category/all/Business"
//   },
//   {
//     key: "categories.AI Services",
//     services: ["Chatbot Dev", "Data Annotation", "AI Training", "Model Tuning"],
//     path: "/category/all/AIServices"
//   },
//   {
//     key: "categories.Lifestyle",
//     services: ["Fitness Coaching", "Cooking Lessons", "Life Coaching", "Meditation"],
//     path: "/category/all/Lifestyle"
//   },
//   {
//     key: "categories.Tech Support",
//     services: ["IT Support", "Troubleshooting", "Remote Help", "Cloud Setup"],
//     path: "/category/all/TechSupport"
//   }
// ]


// function Navbar() {
//   const navigate = useNavigate();
//   const { t } = useTranslation('navbar')
//   const [searchTerm, setSearchTerm] = useState('');
//   const [anchorExplore, setAnchorExplore] = React.useState(null);
//   const [hoveredCategory, setHoveredCategory] = React.useState(null);
//   const [anchorElNav, setAnchorElNav] = React.useState(null);
//   const [anchorElUser, setAnchorElUser] = React.useState(null);
//   const [loading, setLoading] = React.useState(true);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [user, setUser] = useState(null);
//   const { cartItemCount } = useCart();
//   const [searchResults, setSearchResults] = useState([]);



  

//   const handleOpenNavMenu = (event) => {
//     setAnchorElNav(event.currentTarget);
//   };

//   const handleOpenUserMenu = (event) => {
//     setAnchorElUser(event.currentTarget);
//   };

//   const handleCloseNavMenu = () => {
//     setAnchorElNav(null);
//   };

//   const handleCloseUserMenu = () => {
//     setAnchorElUser(null);
//   };

  
//   React.useEffect(() => {
//     const link = document.createElement('link');
//     link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap';
//     link.rel = 'stylesheet';
//     document.head.appendChild(link);
  
//     const token = localStorage.getItem("token"); 
//     if (token) {
//       setIsAuthenticated(true);
//     }
  
//     const timer = setTimeout(() => setLoading(false), 3000);
//     return () => clearTimeout(timer);
//   }, []);
  

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     setTimeout(() => {
//       window.location.href = "http://localhost:5002/logout";
//     }, 1000);
//   };

  

//   const handleSearch = () => {
//     if (searchTerm.trim()) {
//       navigate(`/search/${encodeURIComponent(searchTerm)}`);
//     }
//   };

//   const [profile, setProfile] = useState({
//     FullName: "",
//     Email: "",
//     Headline: "",
//     Bio: "",
//     Language: "English",
//     image:""
//   });

//   const fetchProfile = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await axios.get("http://localhost:5002/profile/me", {
//         withCredentials: true,
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
  
//       const userProfile = response.data.profile;
      
//       if (userProfile) {
//         setProfile({
//           FullName: userProfile.FullName,
//           Email: userProfile.Email,
//           Headline: userProfile.Headline,
//           Bio: userProfile.Bio,
//           Language: userProfile.language,
//           image: userProfile.image, 
//         });
//       }
//     } catch (error) {
//       console.log("No profile found or failed to fetch:", error);
//     }
//   };
  
//   useEffect(() => {
//     fetchProfile();
//   }, []);
  
  
  
//   return (
//     <Box sx={{ fontFamily: 'Inter, sans-serif' ,color:'black'}}> 
//     <AppBar
//       position="sticky"
//       sx={{
//         backgroundColor: 'white',
//         boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
//         width: '100%',
//         left: 0,
//         right: 0,
//         top: 0,
//         fontFamily: 'Inter, sans-serif',
//       }}
//     >
//       <Toolbar disableGutters sx={{ px: 2 ,color:'black'}}>


//     <Typography
//       component="a"
//       href="/"
//       sx={{
//         mr: 2,
//         display: "flex",             
//         alignItems: "center",
//         textDecoration: "none",

//         "& img": {
//           height: { xs: 24, sm: 30, md: 35 },   
//           maxWidth:  { xs: 80, sm: 100, md: 120 }, 
//           objectFit:  "contain",              
//           backgroundColor: "white",
//           p: 0.5,
//           borderRadius: 1,
//         },
//       }}
//     >
//       <img
//         src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
//         alt="Udemy logo"
//       />
//     </Typography>

  

//         <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
//           <IconButton
//             size="large"
//             onClick={handleOpenNavMenu}
//             color="inherit"
//           >
//             <MenuIcon />
//           </IconButton>
//           <Menu
//             id="menu-appbar"
//             anchorEl={anchorElNav}
//             open={Boolean(anchorElNav)}
//             onClose={handleCloseNavMenu}
//             anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
//             transformOrigin={{ vertical: 'top', horizontal: 'left' }}
//             sx={{ display: { xs: 'block', md: 'none'} }}
//           >
//             {pages.map((page) => (
//               <MenuItem key={page.key} onClick={handleCloseNavMenu}>

// <Link key={page.key} to={page.path} style={{ textDecoration: 'none' ,fontSize:'0.8rem',}}>
//                 <Typography sx={{ textAlign: 'center'}}>
//                   {t(page.key)}
//                 </Typography>
//         </Link>
//               </MenuItem>
//             ))}
//           </Menu>
//         </Box>
  
//         <Typography
//           variant="h5"
//           noWrap
//           component="a"
//           href="/"
//           sx={{
//             mr: 2,
//             display: { xs: 'flex', md: 'none' },
//             flexGrow: 1,
//             fontFamily: 'Inter, sans-serif',
//             fontWeight: 700,
//             letterSpacing: '.2rem',
//             color: 'inherit',
//             textDecoration: 'none',
//           }}
//         >
          
//         </Typography>
  
//         <Box sx={{ flexGrow: 1, display: { sm:'none',xs: 'none', md: 'flex' }}}>
//   {pages.map((page) => {
//     if (page.key !== 'Explore') {
//       return (
//         <Link key={page.key} to={page.path} style={{ textDecoration: 'none' ,fontSize:'0.8rem',}}>
//           <Button
//             onClick={handleCloseNavMenu}
//             sx={{
//               my: 2,
//               color: 'black',
//               display: 'block',
//               textTransform: 'none',
//             }}
//           >
//             {t(page.key)}
//           </Button>
//         </Link>
//       );
//     }

//     return (
//       <div
//       key={pages.key}
//       onMouseLeave={() => setHoveredCategory(null)}
//     >
//       <Button
//         onMouseEnter={(e) => setAnchorExplore(e.currentTarget)}
//         sx={{
//           my: 2,
//           color: 'black',
//           display: 'block',
//           textTransform: 'none',
//           fontFamily: 'Inter, sans-serif',
//         }}
//       >
//         {t(pages.key)}
//       </Button>
// {/* 

//       const servicesData = [
//   {
//     key: 'categories.Design',
//     services: ['UI/UX', 'Logo Design', 'Banner Design', 'Graphic Design'],
//     path: '/category/all/Design',
//   },
//   {
//     key: 'categories.Development',
//     services: ['Web Development', 'App Development', 'React.js', 'Node.js'],
//     path: '/category/all/Development',
//   },
//   {
//     key: "categories.Marketing",
//     services:  ["SEO", "Email Marketing", "Social Media", "Ads"],
//     path: "/category/all/Marketing"
//   },
//   {
//     key: "categories.Writing",
//     services: ["Blog Writing", "Copywriting", "Technical Writing", "Proofreading"],
//     path: "/category/all/Writing"
//   },
//   {
//     key: "categories.Video & Animation",
//     services: ["Video Editing", "2D Animation", "3D Animation", "Explainers"],
//     path: "/category/all/VideoAnimation"
//   },
//   {
//     key: "categories.Music & Audio",
//     services: ["Voice Over", "Music Production", "Mixing & Mastering", "Podcast Editing"],
//     path: "/category/all/MusicAudio"
//   },
//   {
//     key: "categories.Business",
//     services: ["Virtual Assistant", "Data Entry", "Market Research", "Business Plans"],
//     path: "/category/all/Business"
//   },
//   {
//     key: "categories.AI Services",
//     services: ["Chatbot Dev", "Data Annotation", "AI Training", "Model Tuning"],
//     path: "/category/all/AIServices"
//   },
//   {
//     key: "categories.Lifestyle",
//     services: ["Fitness Coaching", "Cooking Lessons", "Life Coaching", "Meditation"],
//     path: "/category/all/Lifestyle"
//   },
//   {
//     key: "categories.Tech Support",
//     services: ["IT Support", "Troubleshooting", "Remote Help", "Cloud Setup"],
//     path: "/category/all/TechSupport"
//   }
// ] */}


    
//       <Popover
//         open={Boolean(anchorExplore)}
//         anchorEl={anchorExplore}
//         onClose={() => setAnchorExplore(null)}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
//         transformOrigin={{ vertical: 'top', horizontal: 'left' }}
//         PaperProps={{ onMouseLeave: () => setAnchorExplore(null) }}
//       >
//         <Box sx={{ display: 'flex' }}>
       
//           <Box sx={{ width: 200, fontFamily: 'Inter, sans-serif' }}>
//             {servicesData.map((category) => (
//               <Link
//                 key={category.key}
//                 to={category.path}
//                 style={{ textDecoration: 'none', color: 'inherit' }}
//                 onClick={() => {
//                   setAnchorExplore(null)
//                   setHoveredCategory(null)
//                 }}
//               >
//                 <Box
//                   onMouseEnter={() => setHoveredCategory(category.key)}
//                   sx={{
//                     px: 2,
//                     py: 1,
//                     cursor: 'pointer',
//                     fontSize: '0.85rem',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'space-between',
//                     '&:hover': { backgroundColor: '#6d28d2', color: 'white' },
//                   }}
//                 >
             
//                   {t(category.key)}
//                   <KeyboardArrowRightIcon sx={{ fontSize: 16, ml: 1 }} />
//                 </Box>
//               </Link>
//             ))}
//           </Box>
    
//           {/* Sub-services column */}
//           {hoveredCategory && (
//             <Box
//               sx={{
//                 width: 200,
//                 borderLeft: '1px solid #ddd',
//                 fontFamily: 'Inter, sans-serif',
//               }}
//             >
//               {servicesData
//                 .find((cat) => cat.key === hoveredCategory)
//                 ?.services.map((subItem) => (
//                   <Box
//                     key={subItem}
//                     sx={{
//                       px: 2,
//                       py: 1,
//                       cursor: 'pointer',
//                       fontSize: '0.85rem',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'space-between',
//                       '&:hover': { backgroundColor: '#6d28d2', color: '#666' },
//                     }}
//                   >
//                     {t(`services.${subItem}`)}
//                   </Box>
//                 ))}
//             </Box>
//           )}
//         </Box>
//       </Popover>
//     </div>
    
//     );
//   })}
// </Box>

    
//         <Search>
//           <SearchIconWrapper>
//             <SearchIcon />
//           </SearchIconWrapper>
//           {/* <StyledInputBase
//            placeholder="Search for anything…"
//            inputProps={{ 'aria-label': 'search' }}
//            value={searchTerm}
//            onChange={(e) => setSearchTerm(e.target.value)}
//            onKeyPress={(e) => {
//            if (e.key === 'Enter') {
//            handleSearch();
//            }
//            }}
//          color="black"
//          />   */}

// <StyledInputBase
//   placeholder="Search for anything…"
//   inputProps={{ 'aria-label': 'search' }}
//   value={searchTerm}
//   onChange={(e) => setSearchTerm(e.target.value)}
//   onKeyPress={(e) => {
//     if (e.key === 'Enter') {
//       handleSearch();
//     }
//   }}
// />
//   </Search>

       
// <IconButton component={Link} to="/Cart" sx={{ p: 2}}>
//   <Badge badgeContent={cartItemCount} color="primary" overlap="circular">
//     <ShoppingCartIcon fontSize="small" />
//   </Badge>
// </IconButton>


  
//         {!isAuthenticated && (
//   <Stack direction="row" spacing={2}>
//     <Button
//       variant="outlined"
//       component={Link}
//       to="/Login"
//       sx={{
//         color: "#6d28d2",
//         backgroundColor: "white",
//         fontFamily: 'Inter, sans-serif',
//         fontWeight: "bold",
//         borderColor: "#6d28d2",
//         textTransform: "none",
//         '&:hover': {
//           borderColor: "#6d28d2"
//         }
//       }}
//     >
//       {t('Log in')}
//     </Button>

//     <Button
//       variant="outlined"
//       component={Link}
//       to="/Signup"
//       sx={{
//         color: "white",
//         backgroundColor: "#6d28d2",
//         fontFamily: 'Inter, sans-serif',
//         fontWeight: "bold",
//         textTransform: "none",
//       }}
//     >
//       {t('Sign up')}
//     </Button>
//   </Stack>
// )}



//         <Stack direction="row" spacing={3}>
//           <Box sx={{ flexGrow: 0 ,p:1}}>
//             <Tooltip title="Open settings">
//               <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
//                 <Avatar alt="User" src={profile.image} />
//               </IconButton>
//             </Tooltip>
//             <Menu
//               sx={{ mt: '45px' }}
//               id="menu-appbar"
//               anchorEl={anchorElUser}
//               open={Boolean(anchorElUser)}
//               onClose={handleCloseUserMenu}
//               anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
//               transformOrigin={{ vertical: 'top', horizontal: 'right' }}
//             >
//   {settings.map((setting) => (
//     <MenuItem key={setting.key} onClick={handleCloseUserMenu}>
//       {setting.key ===  'settings.logout' ? (
//         <button
//           onClick={handleLogout}
//           style={{
//             background: 'none',
//             border: 'none',
//             padding: 0,
//             margin: 0,
//             width: '100%',
//             fontFamily: 'Inter, sans-serif',
//             cursor: 'pointer',
//             color: 'inherit',
//             textAlign: 'center'
//           }}
//         >
//           <Typography>{t('logout')}</Typography>
//         </button>
//       ) : (
//         <Link
//           to={setting.path}
//           style={{
//             textDecoration: 'none',
//             color: 'inherit',
//             width: '100%',
//             display: 'block',
//             textAlign: 'center',
//             fontFamily: 'Inter, sans-serif'
//           }}
//         >
//           <Typography>{t(setting.key)}</Typography>
//         </Link>
//       )}
//     </MenuItem>
//   ))}
// </Menu>
//           </Box>
//         </Stack>
//       </Toolbar>
//     </AppBar>
//   </Box>
  
//   );
// }

// export default Navbar;

// src/components/Navbar.jsx

import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  InputBase,
  Menu,
  MenuItem,
  Stack,
  Button,
  Tooltip,
  Avatar,
  Badge,
  Popover,
} from '@mui/material'
import { styled, alpha } from '@mui/material/styles'
import MenuIcon from '@mui/icons-material/Menu'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'
import { useCart } from './CartContext'
import { useTranslation } from 'react-i18next'
import axios from 'axios'

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  color:'black',
  borderColor:'black',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: '100%',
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
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  border:'black',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    [theme.breakpoints.up('sm')]: {
      width: '10ch',
      '&:focus': {
        width: '12ch',
      },
    },
  },
}));

const pages = [
  { key: 'pages.explore',       path: '/explore' },
  { key: 'pages.courses',       path: '/courses' },
  { key: 'pages.plansPricing',  path: '/plans-pricing' },
  { key: 'pages.teach',         path: '/teach-on-udemy' },
  { key: 'pages.manageCourses', path: '/manage-courses' },
  { key: 'pages.myLearning',    path: '/Mylearning' },
]
const settings = [
  { key: 'settings.profile', path: '/Profile' },
  { key: 'settings.logout',  path: '/' },
]
const servicesData = [
  {
    key: 'categories.Design',
    services: ['UI/UX', 'Logo Design', 'Banner Design', 'Graphic Design'],
    path: '/category/all/Design',
  },
  {
    key: 'categories.Development',
    services: ['Web Development', 'App Development', 'React.js', 'Node.js'],
    path: '/category/all/Development',
  },
  {
    key: 'categories.Marketing',
    services: ['SEO', 'Email Marketing', 'Social Media', 'Ads'],
    path: '/category/all/Marketing',
  },
  {
    key: "categories.Writing",
    services: ["Blog Writing", "Copywriting", "Technical Writing", "Proofreading"],
    path: "/category/all/Writing"
  },
  {
    key: "categories.Video & Animation",
    services: ["Video Editing", "2D Animation", "3D Animation", "Explainers"],
    path: "/category/all/VideoAnimation"
  },
  {
    key: "categories.Music & Audio",
    services: ["Voice Over", "Music Production", "Mixing & Mastering", "Podcast Editing"],
    path: "/category/all/MusicAudio"
  },
  {
    key: "categories.Business",
    services: ["Virtual Assistant", "Data Entry", "Market Research", "Business Plans"],
    path: "/category/all/Business"
  },
  {
    key: "categories.AI Services",
    services: ["Chatbot Dev", "Data Annotation", "AI Training", "Model Tuning"],
    path: "/category/all/AIServices"
  },
  {
    key: "categories.Lifestyle",
    services: ["Fitness Coaching", "Cooking Lessons", "Life Coaching", "Meditation"],
    path: "/category/all/Lifestyle"
  },
  {
    key: "categories.Tech Support",
    services: ["IT Support", "Troubleshooting", "Remote Help", "Cloud Setup"],
    path: "/category/all/TechSupport"
  }
  
]

export default function Navbar() {
  const navigate = useNavigate()
  const { t } = useTranslation('navbar')
  const { cartItemCount } = useCart()

  const [searchTerm, setSearchTerm] = useState('')
  const [anchorElNav, setAnchorElNav] = useState(null)
  const [anchorExplore, setAnchorExplore] = useState(null)
  const [hoveredCategory, setHoveredCategory] = useState(null)
  const [anchorElUser, setAnchorElUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [profile, setProfile] = useState({ image: '' })

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsAuthenticated(!!token)
    if (token) {
      axios
        .get('http://localhost:5002/profile/me', {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        })
        .then((resp) => setProfile({ image: resp.data.profile.image || '' }))
        .catch(() => {})
    }
  }, [])

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/search/${encodeURIComponent(searchTerm)}`)
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = 'http://localhost:5002/logout'
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="sticky" color="default" elevation={1}>
        <Toolbar>
          <Link to="/" style={{ marginRight: 16 }}>
            <img
              src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
              alt={t('logoAlt')}
              style={{ height: 35 }}
            />
          </Link>

          {/* Mobile menu */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton onClick={(e) => setAnchorElNav(e.currentTarget)}>
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={() => setAnchorElNav(null)}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.key}
                  component={Link}
                  to={page.path}
                  onClick={() => setAnchorElNav(null)}
                >
                  {t(page.key)}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Desktop links */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) =>
              page.key !== 'pages.explore' ? (
                <Button
                  key={page.key}
                  component={Link}
                  to={page.path}
                  sx={{ textTransform: 'none', color: 'inherit' }}
                >
                  {t(page.key)}
                </Button>
              ) : (
                <Box
                  key={page.key}
                  onMouseLeave={() => setAnchorExplore(null)}
                >
                  <Button
                    onMouseEnter={(e) => setAnchorExplore(e.currentTarget)}
                    sx={{ textTransform: 'none', color: 'inherit' }}
                  >
                    {t(page.key)}
                  </Button>
                  <Popover
                    open={Boolean(anchorExplore)}
                    anchorEl={anchorExplore}
                    onClose={() => setAnchorExplore(null)}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                    transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                    PaperProps={{
                      onMouseLeave: () => setAnchorExplore(null),
                      sx: { pointerEvents: 'auto' },
                    }}
                  >
                    <Box sx={{ display: 'flex' }}>
                      <Box sx={{ width: 200 }}>
                        {servicesData.map((cat) => (
                          <Link
                            key={cat.key}
                            to={cat.path}
                            style={{ textDecoration: 'none', color: 'inherit' }}
                            onClick={() => {
                              setAnchorExplore(null)
                              setHoveredCategory(null)
                            }}
                          >
                            <Box
                              onMouseEnter={() => setHoveredCategory(cat.key)}
                              sx={{
                                px: 2,
                                py: 1,
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'space-between',
                                '&:hover': {
                                  backgroundColor: '#6d28d2',
                                  color: '#fff',
                                },
                              }}
                            >
                              {t(cat.key)}
                              <KeyboardArrowRightIcon fontSize="small" />
                            </Box>
                          </Link>
                        ))}
                      </Box>
                      {hoveredCategory && (
                        <Box
                          sx={{
                            width: 200,
                            borderLeft: 1,
                            borderColor: 'divider',
                          }}
                        >
                          {servicesData
                            .find((c) => c.key === hoveredCategory)
                            .services.map((sub) => (
                              <Box
                                key={sub}
                                sx={{
                                  px: 2,
                                  py: 1,
                                  cursor: 'pointer',
                                  '&:hover': {
                                    backgroundColor: '#6d28d2',
                                    color: '#666',
                                  },
                                }}
                              >
                                {t(`services.${sub}`)}
                              </Box>
                            ))}
                        </Box>
                      )}
                    </Box>
                  </Popover>
                </Box>
              )
            )}
          </Box>

          {/* Search */}
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              inputProps={{ 'aria-label': 'search' }}
            />
          </Search>

          {/* Cart */}
          <IconButton component={Link} to="/Cart" sx={{ ml: 1 }}>
            <Badge badgeContent={cartItemCount} color="primary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          {/* Auth / Avatar */}
          {!isAuthenticated ? (
            <Stack direction="row" spacing={1} sx={{ ml: 2 }}>
              <Button
                component={Link}
                to="/Login"
                variant="outlined"
                sx={{ textTransform: 'none' }}
              >
                {t('buttons.login')}
              </Button>
              <Button
                component={Link}
                to="/Signup"
                variant="contained"
                sx={{ textTransform: 'none' }}
              >
                {t('buttons.signup')}
              </Button>
            </Stack>
          ) : (
            <Box sx={{ ml: 2 }}>
              <Tooltip title={t('settings.profile')}>
                <IconButton onClick={(e) => setAnchorElUser(e.currentTarget)}>
                  <Avatar alt="User" src={profile.image} />
                </IconButton>
              </Tooltip>
              <Menu
                anchorEl={anchorElUser}
                open={Boolean(anchorElUser)}
                onClose={() => setAnchorElUser(null)}
              >
                {settings.map((s) => (
                  <MenuItem
                    key={s.key}
                    onClick={() => {
                      setAnchorElUser(null)
                      if (s.key === 'settings.logout') handleLogout()
                    }}
                  >
                    {t(s.key)}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  )
}
