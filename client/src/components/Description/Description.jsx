import React from 'react'
import { assets } from '../../assets/assets'
import { motion } from 'framer-motion'
import './Description.css'

const Description = () => {
  return (
    <motion.div 
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{once: true}}
    className='description-container'>
        <h1 className='description-title'>
            Create AI Images</h1>
        <p className='description-subtitle'>Turn 
            your imagination into visuals</p>

        <div className='description-content'>
            <img src={assets.sample_img_1} alt='' 
            className='description-image' />

            <div className='description-text'>
                <h2 className='description-heading'>Introducing the AI-Powered Text to
                    Image Generator
                </h2>
                <p className='description-paragraph'>Easily bring your ideas to life with our free AI 
                    image generator. Whether you need stunning
                    visuals or unique imagery, our tool transforms
                    your text into eye-catching images with just a 
                    few clicks. Imagine it, describe it, and watch it
                    come to life Instantly.
                </p>
                <p className='description-paragraph'>Simply type in a text prompt, and our cutting-edge
                    AI will generate high-quality images in seconds. From
                    product visuals to character designs and portraits,
                    even concepts that don't yet exist can be visualized
                    effortlessly. Powered by advanced AI technology, the
                    creative possibilities are limitless!
                </p>
            </div>

        </div>

    </motion.div>
  )
}

export default Description