import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark_arrow.svg'
const Hero = () => {
  return (
                <div className='hero container'>
                              <div className='hero-text'>
                                            <h1>We Ensure better education for a better world</h1>
                                            <p>Join us in shaping the future of education through innovative learning solutions and transformative experiences.</p>
                                            <button className='btn'>Explore more <img src={dark_arrow} alt="" /></button>
                              </div>
    </div>
  )
}

export default Hero