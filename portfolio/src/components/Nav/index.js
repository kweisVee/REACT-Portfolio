import React, { useState } from 'react'
import { Link } from 'react-scroll'

const NAV_LINKS = [
    { label: 'Projects', to: 'projects' },
    { label: 'Experience', to: 'experience' },
    { label: 'Blog', to: 'blog' },
    { label: 'Contact', to: 'contact' },
]

const Nav = ({ theme, toggleTheme }) => {
    const [open, setOpen] = useState(false)

    const closeMenu = () => setOpen(false)

    return (
        <nav className="nav">
            <div className="nav-inner">
                <span className="nav-logo">CV</span>

                <button
                    className="nav-hamburger"
                    onClick={() => setOpen((o) => !o)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                >
                    {open ? '✕' : '☰'}
                </button>

                <div className={`nav-links${open ? ' open' : ''}`}>
                    {NAV_LINKS.map((l) => (
                        <Link
                            key={l.to}
                            to={l.to}
                            smooth
                            duration={500}
                            offset={-70}
                            className="nav-link"
                            onClick={closeMenu}
                        >
                            {l.label}
                        </Link>
                    ))}
                    <button className="nav-toggle" onClick={toggleTheme}>
                        {theme === 'light' ? 'Dark' : 'Light'}
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Nav
