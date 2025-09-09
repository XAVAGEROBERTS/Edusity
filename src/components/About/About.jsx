import React from 'react'
import './About.css'
import about_img from '../../assets/about.jpg'
import play_icon from '../../assets/play_icon.svg'

const About = ({setPlayState}) => {
  return (
                <div className='about'>
                              <div className="about-left">
                                            <img src={about_img} alt="" className='about-img' />
        <img src={play_icon} alt="" className='play-icon' onClick={() => {
          setPlayState(true)}} />
                              </div>
                              <div className="about-right">
                                            <h3>ABOUT UNIVERSITY</h3>
                                            <h2>Nurturing Tommorow's Leaders Today</h2>
                                            <p>Embark on a transformative educational journey with our university's comprehensive education programs. Our cutting-edge curriculum is designed to empower students with the knowlegde, skills and experiences needed to excle in the dynamic field of education.</p>
                                            <p>With a focus on innovation, hands on learning, and the personalised mentorship, our programs prepare aspiring educators to make a meaningful impact in classroms, schools, and communities.</p>
                                            <p>Whetther you aspire to become leader, our diverse range of programs offers the perfect pathways to achive your goals and unloack your full potential in shaping the future of eductaion.</p>
                              </div>
    </div>
  )
}

export default About