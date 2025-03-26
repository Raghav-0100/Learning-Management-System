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
import Skeleton from '@mui/material/Skeleton';
import SwipeableViews from "react-swipeable-views";
import Badge, { badgeClasses } from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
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
    color:"black",
    borderInline:"black"
  }));
  
  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      [theme.breakpoints.up('sm')]: {
        width: '12ch',
        '&:focus': {
          width: '20ch',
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
  {name:'My learning' , path: '/Mylearning'}
];


const settings = [{name:'Profile', path:'/Profile'},
  {name:'Account',path:'/Account'},
  {name:'Dashboard',path:'/Dashboard'}];



function Navbar() {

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
      console.log('Menu closed');
     // setAnchorElNav(null);
    };

    const handleCloseUserMenu = () => {
      setAnchorElUser(null);
    };

  
    React.useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 3000); 
        return () => clearTimeout(timer);
    }, []);
//'#6d28d2' 


  return (
   <div> 
        <div>
       <AppBar position="static" sx={{ backgroundColor: 'white'}}>
  <Container maxWidth="xl">
    <Toolbar disableGutters>
      <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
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
          style={{ backgroundColor: 'black', padding: '4px', borderRadius: '4px' }}
        />
        LMS
      </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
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
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                  <Typography sx={{ textAlign: 'center' }}>{page.name}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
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
            
            LMS
          </Typography>
<Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
  {pages.map((page) => (
    <Link
      key={page.name}
      to={page.path} 
      style={{ textDecoration: 'none' }}
    >
      <Button
        onClick={handleCloseNavMenu}
        sx={{ my: 2, color: 'black', display: 'block', textTransform: 'none' }}
      >
        {page.name}
      </Button>
    </Link>
  ))}
</Box>
          <Search>
        <SearchIconWrapper>
          <SearchIcon />
        </SearchIconWrapper>
        <StyledInputBase
          placeholder="Search for anything…"
          label="Search for anything"
          inputProps={{ 'aria-label': 'search' }}
         />
       </Search>
<IconButton component={Link} to="/Cart">
  <ShoppingCartIcon fontSize="small" />
  <CartBadge color="primary" overlap="circular" style={{ paddingLeft: "1px", paddingRight: "1px" }} />
</IconButton>


      <Stack direction="row" spacing={2}>
      <Button
  variant="outlined"
   component={Link}
  to="/Login"
  sx={{
    color: "black",     
    backgroundColor: "white" ,
    paddingleft:'50px',
    marginleft:'50px',
    margin:'50px'
  }}
>
  Log in
</Button>

<Button
  variant="outlined"
  component={Link}
  to="/Signup"
  sx={{
    color: "black",
    backgroundColor: "#6d28d2",
    paddingleft: '10px'
  }}
>
  Sign up
</Button>


<Box sx={{ flexGrow: 0 }}>
  <Tooltip title="Open settings">
    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
    </IconButton>
  </Tooltip>
  <Menu
    sx={{ mt: '45px' }}
    id="menu-appbar"
    anchorEl={anchorElUser}
    anchorOrigin={{
      vertical: 'top',
      horizontal: 'right',
    }}
    keepMounted
    transformOrigin={{
      vertical: 'top',
      horizontal: 'right',
    }}
    open={Boolean(anchorElUser)}
    onClose={handleCloseUserMenu}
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
      </Container>
    </AppBar>
</div>
</div>

  )
}

export default Navbar

//<img src="https://img-c.udemycdn.com/notices/web_carousel_slide/image/7cf3ac87-6438-4c2f-9d7a-e7b5467d5105.png" alt="" width="1340" height="400" loading="eager">