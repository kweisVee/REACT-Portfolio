import React from 'react'
import { Link } from 'react-scroll'
import photo from '../../images/aboutMeImg.jpg'

const Hero = () => (
    <header className="hero">
        <div className="hero-photo">
            <img src={photo} alt="Chrissy Vinco" />
        </div>
        <div className="hero-text">
            <p className="hero-role">Software Engineer</p>
            <h1 className="hero-name">Chrissy Yusay</h1>
            <p className="hero-desc">
                I build web applications from database to interface, mostly
                with Java Spring Boot, SQL and JavaScript. I like picking up
                new stacks and writing about what I learn.
            </p>
            <Link
                to="projects"
                smooth
                duration={500}
                offset={-70}
                className="hero-cta"
            >
                See my work
            </Link>
        </div>
    </header>
)

export default Hero
