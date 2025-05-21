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
import Courses from './Courses';
import { useTranslation } from 'react-i18next';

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
  { name: 'newnavbar.Design', path: '/category/all/Design' },
  { name: 'newnavbar.Web development', path: '/category/all/Development' },
  { name: 'newnavbar.Web development', path: '/category/all/Development' },
  { name: 'newnavbar.Software Testing', path: '/category/all/Development' },
  { name: 'newnavbar.Game development', path: '/category/all/Development' },
  { name: 'newnavbar.Business', path: '/category/all/Business' },
  { name: 'newnavbar.Mobile development', path: '/category/all/Development' },
  { name: 'newnavbar.Marketing', path: '/category/all/Marketing' },
  { name: 'newnavbar.AI Services', path: '/category/all/AIServices' },
  { name: 'newnavbar.LifeStyle', path: '/category/all/Lifestyle' },
 
];

function newNavbar() {
    const {t,i18n}=useTranslation();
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
  <Container maxWidth="l">
    <Toolbar disableGutters>
      <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
    
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none',fontFamily:"Inter,san-serif" } }}>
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
              sx={{ display: { xs: 'block', md: 'none' ,fontFamily:"Inter,san-serif"} }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                  <Typography sx={{ textAlign: 'center' }}>{t(page.name)}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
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
        sx={{ml:1, my: 2, color: 'black', display: 'block', textTransform: 'none',p:1 }}
      >
        {t(page.name)}
      </Button>
    </Link>
  ))}
</Box>
        </Toolbar>
      </Container>
    </AppBar>
</div>
</div>

  )
}

export default newNavbar

