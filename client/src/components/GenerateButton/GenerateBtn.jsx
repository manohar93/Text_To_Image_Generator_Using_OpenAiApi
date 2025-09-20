import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { motion } from 'framer-motion'
import './GenerateBtn.css'
import { AppContext } from '../../context/AppContext'
import { useNavigate } from 'react-router-dom'

const GenerateBtn = () => {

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
    <motion.div 
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{once: true}}
    className='generate-btn-container'>
        <h1 className='generate-btn-heading'>See the magic. Try now</h1>

        <button onClick={onClickHandler} className='generate-btn'>Generate Images
            <img src={assets.star_group} alt="" className='h-6'/>
        </button>

    </motion.div>
  )
}

export default GenerateBtn