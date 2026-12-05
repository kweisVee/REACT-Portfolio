import React from 'react'

const PROJECTS = [
    {
        name: 'Hollywood Theater',
        desc: 'A booking reservation app.',
        stack: 'MongoDB \u00b7 Express \u00b7 React \u00b7 Node.js',
        href: 'https://github.com/kweisVee/HollywoodTheater',
    },
    {
        name: 'Mood Tracker',
        desc: 'An iOS project with its own backend.',
        stack: 'Swift \u00b7 SwiftUI \u00b7 Texture \u00b7 Node.js \u00b7 Express \u00b7 MongoDB',
        href: 'https://github.com/kweisVee/iOS-Mood-Tracker',
    },
    {
        name: 'Treater',
        desc: 'A Twitter-like social media web app.',
        stack: 'Django \u00b7 JavaScript \u00b7 HTML \u00b7 CSS \u00b7 SQLite',
        href: 'https://github.com/kweisVee/Treater',
    },
    {
        name: 'Hotel Paraiso',
        desc: 'A hotel booking system.',
        stack: 'Node.js \u00b7 Express \u00b7 JavaScript \u00b7 MongoDB',
        href: 'https://github.com/ccapdev1920T2/s12g9',
    },
    {
        name: 'BookBay',
        desc: 'An online bookstore Android app.',
        stack: 'Java \u00b7 MongoDB',
        href: 'https://github.com/gwyneth-ang/MOBDEVE-S15-Group-9',
    },
]

const Projects = () => (
    <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
            {PROJECTS.map((p) => (
                <a
                    key={p.name}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card"
                >
                    <h3 className="project-name">{p.name}</h3>
                    <p className="project-desc">{p.desc}</p>
                    <p className="project-stack">{p.stack}</p>
                </a>
            ))}
        </div>
    </section>
)

export default Projects
