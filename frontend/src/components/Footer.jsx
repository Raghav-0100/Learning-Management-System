import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
    return (
        <footer className='footer' id='_footer'>
            <div className='topFooter'>
                <div className='_links'>
                    <Link className='Links' to="/">Udemy Business</Link>
                    <Link className='Links' to="/">Teach on Udemy</Link>
                    <Link className='Links' to="/">Get the app</Link>
                    <Link className='Links' to="/">About us</Link>
                    <Link className='Links' to="/">Contact us</Link>
                </div>
                <div className='_links'>
                    <Link className='Links' to="/">Careers</Link>
                    <Link className='Links' to="/">Blog</Link>
                    <Link className='Links' to="/">Help and Support</Link>
                    <Link className='Links' to="/">Affiliate</Link>
                    <Link className='Links' to="/">Investors</Link>
                </div>
                <div className='_links'>
                    <Link className='Links' to="/">Terms</Link>
                    <Link className='Links' to="/">Privacy policy</Link>
                    <Link className='Links' to="/">Cookie settings</Link>
                    <Link className='Links' to="/">Site map</Link>
                    <Link className='Links' to="/">Accessibility statement</Link>
                </div>
                <div className='button'>
                    <button className='Globe_Button'>
                        <span className="material-symbols-outlined">language</span>
                        <span> English</span>
                    </button>
                </div>
            </div>

            <Link className='bottomFooter' to="#">
                <img src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy-inverted.svg" alt="udemy logo"/>
                <p>© 2025 LMS, Inc.</p>
            </Link>

            <div className='forSticky'></div>
        </footer>
    )
}
