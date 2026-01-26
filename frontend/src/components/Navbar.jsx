import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navSections } from '../config/projects'

const sectionIcons = {
  nlp: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  ),
  rag: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      <circle cx="9" cy="10" r="1" fill="currentColor"/>
      <circle cx="15" cy="10" r="1" fill="currentColor"/>
    </svg>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState(['nlp'])
  const location = useLocation()

  const closeMenu = () => {
    setMenuOpen(false)
    setExpandedSections([])
  }

  const toggleSection = (sectionId) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  const isProjectActive = (section) => {
    return section.projects.some(p => location.pathname === p.path)
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-mark">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 10 Q10 9 13 14 Q16 22 16 22 Q16 22 19 14 Q22 9 27 10"/>
              <circle cx="16" cy="22" r="2.5" fill="currentColor"/>
              <path d="M8 7 L10 11 L12 8" strokeWidth="1.5"/>
              <circle cx="10" cy="11" r="1" fill="currentColor"/>
            </svg>
          </span>
          <span className="logo-text">
            <span className="logo-text-main">ML Portfolio</span>
            <span className="logo-text-sub">by David Zuokumor</span>
          </span>
        </NavLink>

        <button
          className={`navbar-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <NavLink
            to="/"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
            end
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Home
          </NavLink>

          {navSections.map(section => (
            <div key={section.id} className="nav-section">
              <button
                className={`nav-section-toggle ${isProjectActive(section) ? 'has-active' : ''}`}
                onClick={() => toggleSection(section.id)}
              >
                <span className="nav-section-label">
                  {sectionIcons[section.id]}
                  {section.label}
                </span>
                <svg
                  className={`nav-chevron ${expandedSections.includes(section.id) ? 'expanded' : ''}`}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div className={`nav-section-content ${expandedSections.includes(section.id) ? 'expanded' : ''}`}>
                {section.projects.map(project => (
                  <NavLink
                    key={project.id}
                    to={project.path}
                    className={({ isActive }) => `navbar-sublink ${isActive ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    {project.name}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}

          <a
            href="https://github.com/dzuokumor"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-link navbar-github"
            onClick={closeMenu}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
