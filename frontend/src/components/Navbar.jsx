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
    
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    [theme.breakpoints.up('sm')]: {
      width: '8ch',
      '&:focus': {
        width: '9ch',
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

    const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

    const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };


  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="sticky" color="default" elevation={1}>
        <Toolbar>
          <Link to="/" style={{ marginRight: 16 }}>
            <img
              src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
              alt={t('logoAlt')}
              style={{ height: 25 }}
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

          {/* {!isAuthenticated ? (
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
                    to={s.path}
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
    </Box> */}


{!isAuthenticated && (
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
        textTransform: "none",
        '&:hover': {
          borderColor: "#6d28d2"
        }
      }}
    >
      {t('Log in')}
    </Button>

    <Button
      variant="outlined"
      component={Link}
      to="/Signup"
      sx={{
        color: "white",
        backgroundColor: "#6d28d2",
        fontFamily: 'Inter, sans-serif',
        fontWeight: "bold",
        textTransform: "none",
      }}
    >
      {t('Sign up')}
    </Button>
  </Stack>
)}



        <Stack direction="row" spacing={3}>
          <Box sx={{ flexGrow: 0 ,p:1}}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="User" src={profile.image} />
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
    <MenuItem key={setting.key} onClick={handleCloseUserMenu}>
      {setting.key ===  'settings.logout' ? (
        <button
          onClick={handleLogout}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            margin: 0,
            width: '100%',
            fontFamily: 'Inter, sans-serif',
            cursor: 'pointer',
            color: 'inherit',
            textAlign: 'center'
          }}
        >
          <Typography>{t('logout')}</Typography>
        </button>
      ) : (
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
          <Typography>{t(setting.key)}</Typography>
        </Link>
      )}
    </MenuItem>
  ))}
</Menu>
          </Box>
        </Stack>
      </Toolbar>
    </AppBar>
  </Box>
  )
}
