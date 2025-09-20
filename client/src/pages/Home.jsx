import React from 'react'
import Header from '../components/Header/Header'
import Steps from '../components/steps/Steps'
import Description from '../components/Description/Description'
import Testimonials from '../components/Testimonial/Testimonials'
import GenerateBtn from '../components/GenerateButton/GenerateBtn'

const Home = () => {
  return (
    <div>
        <Header />
        <Steps />
        <Description />
        <Testimonials />
        <GenerateBtn />
    </div>
  )
}

export default Home