import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { motion } from 'framer-motion'
import './Result.css'
import { AppContext } from '../../context/AppContext'

const Result = () => {

  const [image, setImage] = useState(assets.sample_img_1)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState('')

  const {generateImage} = useContext(AppContext)

  const onSubmitHandler = async (e) =>{
    e.preventDefault()
    setLoading(true)

    if(input){
      const image = await generateImage(input)
      if(image){
        setIsImageLoaded(true)
        setImage(image)
      }
    }
    setLoading(false)
  }

  return (
    <motion.form 
      initial={{opacity:0.2, y:100}}
      transition={{duration:1}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true}}
      onSubmit={onSubmitHandler} className='result-container'>
      <div>
        <div className='image-wrapper'>
          <img src={image} alt="" className='result-image'/>
          <span className={`loading-bar ${loading ? 'loading' : ''}`}/>
        </div>
        {/* <p className={!loading ? 'hidden' : ''}>Loading.....</p> */}
        {loading && <p className="loading-text">Loading...</p>}

    </div>

{!isImageLoaded && 
    <div className='input-section'>

      <input onChange={e => setInput(e.target.value)} 
        value={input}
        type="text" 
        placeholder='Describe what you want to generate'
        className='input-field'
     />
      <button type='submit' className='generate-button'>
        Generate
      </button>
    </div>
}
{isImageLoaded &&
    <div className='action-buttons'>
      <p onClick={()=>{setImageLoaded(false)}}
       className='generate-another'
      >
        Generate Another
      </p>
      <a href={image} download className='download-button'>Download</a>
    </div>
}
    </motion.form>
  )
}

export default Result

