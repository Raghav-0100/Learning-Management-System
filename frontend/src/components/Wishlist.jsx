import React,{useState} from 'react'
import {Button} from "@mui/material";
import { useTranslation } from 'react-i18next';

function Wishlist() {
  const {t,i18n}=useTranslation();
  return (
    <div>
      <Button
  variant="contained"
  sx={{
    display: "block",
    mx: "auto",           
    mt: { xs: 4, sm: 8, md: 20 }, 
    px: { xs: 2, sm: 4 },    
    color: "white",
    backgroundColor: "#6d28d2",
    fontWeight: "bold",
    textTransform: "none",
    width: { xs: "100%", sm: "60%", md: "auto" } 
  }}
>
  {t('Learn.title10')}
</Button>

    </div>
  )
}

export default Wishlist