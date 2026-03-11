import React from 'react'
import './Hero.css'
import hand_icon from '../assets/all-products/hand_icon.png';
import arrow_icon from '../assets/all-products/arrow_icon.png';
import hero_image from '../assets/all-products/hero_image.png'

const Hero = () => {
  return (
    <div className='hero'>

        <div className="hero-left">
            <h2>NEW ARRIVALS ONLY </h2>
            <div>
            <div className="hero-hand-icon">
                <p>New</p>
                <img src={hand_icon} alt="" />
            </div>
            <p  className="collect">Collection</p>
            <p>for every one</p>
        </div>
        
        <div className="hero-latest-btn">
            <div>Latest collection</div>
            <img src={arrow_icon} alt="" />
        </div>
        </div>

        <div className="hero-right">
            <img src={hero_image} alt="" />
        </div>
       
      
    </div>
  )
}

export default Hero
