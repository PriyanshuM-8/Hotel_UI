import React from 'react'
import "./CSS/Hero.css"
const Hero = () => {
    return (
        <>
            <section className='hero'>
                <div className="video-wrapper">
                    <video autoPlay muted loop src="/Video/hero_video.mp4"></video>
                </div>
                <div className="hero-content">
                    <p>Luxury Hotel Experience</p>
                    <h1>A unique Experience <br />
                        where to stay</h1>
                        <div className='tripAdvison-container'>
                            <img src="/Images/tripadvisors.png" alt="tripAdvison" height={300} width={300}/>
                            
                        </div>
                </div>
            </section>


        </>
    )
}

export default Hero