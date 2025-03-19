// import React from 'react'
// import './Footer.css';
// function Footer() {
//   return (
//    <div className='Footer-main'>
//     <h2>LMS</h2>
//    </div>
//   )
// }
// export default Footer


import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'


export default function Footer() {
    return (
        <footer className='footer' id='_footer'>
            <div className='topFooter'>
                <div className='_links'>
                  <div className='Links'>Udemy Business</div>
                  <div className='Links'>Teach on Udemy</div>
                  <div className='Links'>Get the app</div>
                  <div className='Links'>About us</div>
                  <div className='Links'>Contact us</div>
                </div>
                <div className='_links'>
                <div className='Links'>Careers</div>
                <div className='Links'>Blog</div>
                <div className='Links'>Help and Support</div>
                <div className='Links'>Affiliate</div>
                <div className='Links'>Investors</div>
                </div>
                <div className='_links'>
                <div className='Links'>Terms</div>
                <div className='Links'>Privacy policy</div>
                <div className='Links'>Cookie settings</div>
                <div className='Links'>Site map</div>
                <div className='Links'>Accessibility statement</div>
                </div>
                <div className='button'>
                    <button className='Globe_Button'><span className="material-symbols-outlined">language</span><span> English</span></button>
                </div>
            </div>
            <Link className='bottomFooter'>
                <img src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy-inverted.svg" alt="udemy logo"/>
                <p>© 2025 LMS, Inc.</p>
            </Link>
            <div className='forSticky'>
            </div>
        </footer>
    )
}