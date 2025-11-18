import React from 'react'
import './Hero.css'
import profile_img from '../../assets/myself.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="" />
      <h1><span>I'm Raymond Chidubem,</span> Frontend developer based in Nigeria.</h1>
      <p>i am a frontend developer, with 1 year of experience in wed development.</p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with Me</AnchorLink></div>
        <div className="hero-resume">My resume</div>
      </div>
    </div>
  )
}

export default Hero
 