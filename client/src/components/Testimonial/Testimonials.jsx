import React from 'react'
import { assets, testimonialsData } from '../../assets/assets'
import { motion } from 'framer-motion'
import './Testimonials.css';

const Testimonials = () => {
  return (
    <motion.div 
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{once: true}}
    className='testimonials-container'>

        <h1 className='testimonials-title'>
            Customer testimonials
        </h1>
        <p className='testimonials-subtitle'>
            What Our Users Are Saying
        </p>

        <div className='testimonials-grid'>
            {testimonialsData.map((testimonial, index)=>(
                <div key={index} className='testimonial-card'>
                    <div className='testimonial-content'>
                        <img src={testimonial.image} alt="" 
                        className='testimonial-avatar' />
                        <h2 className='testimonial-name'>{testimonial.name}</h2>
                        <p className='testimonial-role'>{testimonial.role}</p>
                        <div className='testimonial-stars'>
                            {Array(testimonial.stars).fill().map((item, index)=>(
                                <img key={index} src={assets.rating_star} alt='star' />
                            ))}
                        </div>
                        <p className='testimonial-text'>
                            {testimonial.text}</p>
                    </div>
                </div>
            ))}
        </div>

    </motion.div>
  )
}

export default Testimonials