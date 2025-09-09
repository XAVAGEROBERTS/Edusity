import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.svg'
import back_icon from '../../assets/back-icon.svg'
import user_1 from '../../assets/user-1.jpg'
import user_2 from '../../assets/user-2.jpg'
import user_3 from '../../assets/user-3.jpg'
import user_4 from '../../assets/user-4.jpg'

const Testimonials = () => {

              const slider = useRef();
              let tx = 0;


              const slideForward = () => {
                            if (tx > -50) {
                                          tx -= 25;
                            }
                            slider.current.style.transform = `translateX(${tx}%)`;
              }
              const slideBackward = () => {
                             if (tx < 0) {
                                          tx += 25;
                            }
                            slider.current.style.transform = `translateX(${tx}%)`;
               }

  return (
                <div className='testimonials'>
                              <img src={next_icon} alt="" className='next-btn' onClick={slideForward} />
                              <img src={back_icon} alt="" className='back-btn' onClick={slideBackward} />
                              <div className="slider">
                                            <ul ref={slider}>
                                                          <li>
                                                                        <div className="slide">
                                                                                      <div className="user-info">
                                                                                                    <img src={user_1} alt="" />
                                                                                                    <div>
                                                                                                                  <h3>Anna Keibalo</h3>
                                                                                                                  <span>Edusity, USA</span>
                                                                                                    </div>
                                                                                      </div>
                                                                                      <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitiment to academic excellence have truly exceeded my expectations.</p>
                                                                        </div>
                                                          </li>
                                                          <li>
                                                                        <div className="slide">
                                                                                      <div className="user-info">
                                                                                                    <img src={user_2} alt="" />
                                                                                                    <div>
                                                                                                                  <h3>Ibrahim Nkruma</h3>
                                                                                                                  <span>Edusity, South Africa</span>
                                                                                                    </div>
                                                                                      </div>
                                                                                      <p>My experience at Edusity has been truly transformative. The university's dedication to fostering a collaborative learning environment, coupled with its cutting-edge infrastructure, has enabled me to grow both academically and personally. I'm grateful for the opportunities I've had here and look forward to the bright future ahead.</p>
                                                                        </div>
                                                          </li>
                                                          <li>
                                                                        <div className="slide">
                                                                                      <div className="user-info">
                                                                                                    <img src={user_3} alt="" />
                                                                                                    <div>
                                                                                                                  <h3>Thai Nguyen</h3>
                                                                                                                  <span>Edusity, Japan</span>
                                                                                                    </div>
                                                                                      </div>
                                                                                      <p>Edusity has been an incredible journey for me. The faculty's expertise, the vibrant campus life, and the emphasis on innovation have all contributed to an unforgettable educational experience. I'm proud to be a part of the Edusity community and excited to see where my future takes me.</p>
                                                                        </div>
                                                          </li>
                                                          <li>
                                                                        <div className="slide">
                                                                                      <div className="user-info">
                                                                                                    <img src={user_4} alt="" />
                                                                                                    <div>
                                                                                                                  <h3>Gustavo Sanchez</h3>
                                                                                                                  <span>Edusity, Spain</span>
                                                                                                    </div>
                                                                                      </div>
                                                                                      <p>Studying at Edusity has been a game-changer for me. The supportive faculty, cutting-edge resources, and dynamic campus community have all come together to create an environment that fosters growth, creativity, and success. I'm grateful for the experience and confident that it will shape my future in meaningful ways.</p>
                                                                        </div>
                                                          </li>
                                          </ul>
                              </div>
    </div>
  )
}

export default Testimonials