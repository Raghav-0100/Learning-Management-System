import React,{useState} from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'
import { useTranslation } from 'react-i18next';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import LanguageIcon from '@mui/icons-material/Language';
  

export default function Footer() {

  const { t, i18n } = useTranslation();
  const [checked, setChecked] = useState(false);

   const handleLanguageChange = (event) => {
        const newLanguage = event.target.checked ? 'es' : 'en';
        i18n.changeLanguage(newLanguage);
        localStorage.setItem('language',newLanguage);
        setChecked(event.target.checked);
      };

    return (
        <footer className='footer' id='_footer'>
            <div className='topFooter'>
                <div className='_links'>
                    <Link className='Links' to="/">{t('Udemy Business')}</Link>
                    <Link className='Links' to="/">{t('Teach on Udemy')}</Link>
                    <Link className='Links' to="/">{t('Get the app')}</Link>
                    <Link className='Links' to="/">{t('About us')}</Link>
                    <Link className='Links' to="/">{t('Contact us')}</Link>
                </div>
                <div className='_links'>
                    <Link className='Links' to="/">{t('Careers')}</Link>
                    <Link className='Links' to="/">{t('Blog')}</Link>
                    <Link className='Links' to="/">{t('Help and Support')}</Link>
                    <Link className='Links' to="/">{t('Affiliate')}</Link>
                    <Link className='Links' to="/">{t('Investors')}</Link>
                </div>
                <div className='_links'>
                    <Link className='Links' to="/">{t('Terms')}</Link>
                    <Link className='Links' to="/">{t('Privacy policy')}</Link>
                    <Link className='Links' to="/">{t('Cookie settings')}</Link>
                    <Link className='Links' to="/">{t('Site map')}</Link>
                    <Link className='Links' to="/">{t('Accessibility statement')}</Link>
                </div>
   
                <FormGroup>
                    {/* < LanguageIcon /> */}
              <FormControlLabel
              sx={{color:'white'}}
                control={<Checkbox sx={{color:'white'}} checked={checked} onChange={handleLanguageChange} />}
                label={checked ? t('English') : t('Spanish')}
              />
            </FormGroup>
                        
                </div>

    

            <Link className='bottomFooter' to="#">
                <img src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy-inverted.svg" alt="udemy logo"/>
                <p>© 2025 LMS, Inc.</p>
            </Link>

            <div className='forSticky'></div>
        </footer>
    )
}
