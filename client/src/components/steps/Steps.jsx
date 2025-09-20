import React from 'react'
import { stepsData } from '../../assets/assets'
import { motion } from 'framer-motion'
import './Steps.css'

const Steps = () => {
  return (
    <motion.div 
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{once: true}}
    className='steps-container'>
        <h1 className='steps-title'>How it works</h1>
        <p className='steps-subtitle'>Transform 
            Words Into Stunning Images</p>

        <div className='steps-list'>
            {stepsData.map((item, index)=>(
                <div key={index} className='step-card'>
                    <img className='step-icon' src={item.icon} alt=""  />
                    <div>
                        <h2 className='step-title'>{item.title}</h2>
                        <p className='step-description'>{item.description}</p>
                    </div>
                </div>
            ))}
        </div>

    </motion.div>
  )
}

export default Steps