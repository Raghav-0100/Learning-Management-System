import React from 'react'
import {Button,Typography} from "@mui/material";
import {Link} from "react-router-dom"

function Certifications() {
  return (
    <div>
        <Typography variant="h6" gutterBottom sx={{ml:5, mt:5,fontWeight:"bold"}}>
                 My badges
                     </Typography>
                     <Typography variant="body1" gutterBottom sx={{ml:5,mt:3}}>
                     You have earned and uploaded <strong>0 badges</strong>
                     </Typography>

                     <Button variant="contained" 
                    sx={{
                      color: "white",
                      backgroundColor: "#6d28d2",
                      marginLeft: '1050px',
                      marginBottom:'50px',
                       fontWeight: "bold" ,
                       textTransform:"none"
                    }}>
                      Import new Badge
                    </Button>
                     <Typography variant="body1" gutterBottom sx={{ml:5}}>
                     Currently, there are no badges uploaded to your profile. Begin your journey towards your certification goals or 
                     </Typography>
                     <Typography variant="body1" gutterBottom sx={{ml:5}}>
                     <Link href="#" sx={{ color: "#6a1b9a", fontWeight: "bold", textDecoration: "none",fontFamily:"Inter,san-serif" }}>
                     Upload third party
                    </Link>{" "}
                   badges to your profile and impress your peers with your accomplishments. Start preparing for your next certificate today!
                     </Typography>

     
    </div>
  )
}

export default Certifications