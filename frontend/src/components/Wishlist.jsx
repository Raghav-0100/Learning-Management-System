import React from 'react'
import {Button} from "@mui/material";


function Wishlist() {
  return (
    <div>
               <Button variant="contained" 
               sx={{
                 color: "white",
                 backgroundColor: "#6d28d2",
                 marginLeft: '550px',
                 marginTop:'150px',
                  fontWeight: "bold" 
               }}>
                 Browse courses now
               </Button>
    </div>
  )
}

export default Wishlist