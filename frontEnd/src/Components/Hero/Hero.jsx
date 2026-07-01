import React from 'react'
import "./Hero.css"
import hand_icon from "../../assets/hand_icon.png"
import arrow_icon from "../../assets/arrow_icon.png"
import woman from "../../assets/p8.webp"
const Hero = () => {
  return (
    <div>
        <div className="Hero">
            <div className="hero-left">
           <h2>Best Deals ! Best Prices !</h2>     
           
            <div className="hero-hand-icon">
                <p>new</p>
                <img src={hand_icon} alt="hand image" height="60px"/>
            </div>
            <p>collection</p>
            <p>for everyone</p>
             </div>
             <div className="hero-latest-btn">
                  <div>Latest Collection </div>
                  <img src={arrow_icon} alt="arrow-icon" height="30px"/>
             </div>
            <div className="hero-right">
 <img src={woman} alt="" height="400px" />
            </div>
        </div>
    </div>
  )
}

export default Hero