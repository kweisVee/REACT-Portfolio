import React from 'react'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Blog from '../components/Blog'
import Contact from '../components/Contact'

const Home = ({ theme, toggleTheme }) => {
    return (
        <>
            <Nav theme={theme} toggleTheme={toggleTheme} />
            <main className="page">
                <Hero />
                <Projects />
                <Experience />
                <Blog />
                <Contact />
                <footer className="footer">
                    &copy; {new Date().getFullYear()} Chrissy Yusay
                </footer>
            </main>
        </>
    )
}

export default Home
