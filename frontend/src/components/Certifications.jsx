import React,{useState} from 'react'
import {Button,Typography} from "@mui/material";
import {Link} from "react-router-dom"
import { useTranslation } from 'react-i18next';

function Certifications() {
  const {t,i18n}=useTranslation();
  return (
    <div>
        <Typography variant="h6" gutterBottom sx={{ml:5, mt:5,fontWeight:"bold"}}>
                 {t('Learn.title14')}
                     </Typography>
                     <Typography variant="body1" gutterBottom sx={{ml:5,mt:3}}>
                     {t('Learn.title15')}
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
                        {t('Learn.title16')}
                    </Button>
                     <Typography variant="body1" gutterBottom sx={{ml:5}}>
                     {t('Learn.title17')}
                     </Typography>
                     <Typography variant="body1" gutterBottom sx={{ml:5}}>
                     <Link href="#" sx={{ color: "#6a1b9a", fontWeight: "bold", textDecoration: "none",fontFamily:"Inter,san-serif" }}>
                     {t('Learn.title18')}
                    </Link>{" "}
                    {t('Learn.title19')}
                     </Typography>

     
    </div>
  )
}

export default Certifications