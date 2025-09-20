import React from 'react'
import { assets } from '../../assets/assets'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer-container'>

        <img src={assets.logo} alt='' width={150} className="footer-logo" />

        <p className='footer-text'>
            Copyright @GreatStack.dev | All right reserved.</p>

        <div className='footer-socials'>
            <img src={assets.facebook_icon} alt="Facebook" width={35}/>
            <img src={assets.twitter_icon} alt="Twitter" width={35}/>
            <img src={assets.instagram_icon} alt="Instagram" width={35}/>
        </div>

    </div>
  )
}

export default Footer