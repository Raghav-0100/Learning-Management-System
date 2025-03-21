import React from 'react'
import Navbar from '../Navbar.jsx'
import NewNavbar from './NewNavbar.jsx'
import {
  Container,
  Typography,
} from "@mui/material";

function Courses() {
  return (
    <div>
<Navbar/>
    <NewNavbar/>
    <Container sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
     Web development Courses
      </Typography>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
      Courses to get you started
      </Typography>
      <Typography variant="h6" gutterBottom >
      Explore courses from experienced, real-world experts.
      </Typography>
      </Container>
        </div>
  )
}

export default Courses