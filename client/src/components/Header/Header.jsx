import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { motion } from "motion/react"
import { AppContext } from '../../context/AppContext'
import { useNavigate } from 'react-router-dom'
import './Header.css'

const Header = () => {

  const {user, setShowLogin} = useContext(AppContext)
  const navigate = useNavigate()

  const onClickHandler = ()=>{
    if(user){
      navigate('/result')
    }else{
      setShowLogin(true)
    }
  }

  return (
    <motion.div className='header-wrapper'
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{once: true}}>

      <motion.div className='header-badge'
      initial={{opacity:0, y:-20}}
      animate={{ opacity: 1, y: 0}}
      transition={{delay: 0.2, duration: 0.8}}
      >
            <p>Best text to image generator</p>
            <img src={assets.star_icon} alt="" />
       </motion.div>

        <motion.h1 className='header-title'>Turn text to <span className='highlighted-word'
        initial={{ opacity: 0}}
        animate= {{ opacity: 1}}
        transition={{ delay: 0.4, duration: 2}}>
          image</span>, in seconds.</motion.h1>

        <motion.p className='tagline-text'
        initial={{ opacity: 0, y: 20}}
        animate={{ opacity: 1, y:0 }}
        transition={{delay: 0.6, duration: 0.8}}
        >Unleash your creativity with AI. Turn your imagination into
            visual art in seconds - just type, and watch the magic happen.
        </motion.p>

        <motion.button onClick={onClickHandler} className='generate-btn'
        whileHover={{scale: 1.05 }}
        whileTap={{scale: 0.95 }}
        initial={{ opacity: 0}}
        animate={{ opacity: 1 }}
        transition={{ default: {duration:0.5 }, opacity: {delay: 0.8 , duration: 1}}}
        >
            Generate Images
            <img src={assets.star_group} alt="" />
        </motion.button>

        <motion.div className='image-grid'
        initial={{ opacity: 0}}
        animate={{ opacity: 1}}
        transition={{ delay: 1, duration: 1}}
        >
            {Array(6).fill('').map((item, index)=>(
              <motion.img
              whileHover={{ scale: 1.05, duration: 0.1}}
              src={index % 2 === 0 ? assets.sample_img_2
                 :assets.sample_img_1} 
              alt="" key={index} width={70} className='grid-img'/>
            ))}
        </motion.div>
        
        <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8}}
        className='image-caption'>Generated images from imagify</motion.p>

    </motion.div>
  )
}

export default Header