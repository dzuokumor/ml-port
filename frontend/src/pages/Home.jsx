import { Link } from 'react-router-dom'
import { allProjects } from '../config/projects'

const projectIcons = {
  summarizer: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  ),
  sentiment: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
      <line x1="9" y1="9" x2="9.01" y2="9"/>
      <line x1="15" y1="9" x2="15.01" y2="9"/>
    </svg>
  ),
  chatbot: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  )
}

const stats = [
  { value: '3+', label: 'Projects', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    </svg>
  )},
  { value: 'Deep Learning', label: 'Focus', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>
    </svg>
  )},
  { value: 'Live', label: 'Demos', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  )}
]

const techStack = [
  { abbr: 'Py', name: 'PyTorch' },
  { abbr: 'TF', name: 'TensorFlow' },
  { abbr: 'HF', name: 'Transformers' },
  { abbr: 'LC', name: 'LangChain' },
  { abbr: 'Fl', name: 'Flask' },
  { abbr: 'Re', name: 'React' }
]

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-badge">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="12 2 2 7 12 12 22 7 12 2"/>
            <polyline points="2 17 12 22 22 17"/>
            <polyline points="2 12 12 17 22 12"/>
          </svg>
          Machine Learning
        </div>
        <h1>
          Interactive <span className="gradient-text">ML Demos</span>
        </h1>
        <p>
          Explore production-ready machine learning models with live interactive demos. Built with PyTorch, TensorFlow, and modern frameworks.
        </p>

        <div className="hero-stats">
          {stats.map((stat, i) => (
            <div key={i} className="hero-stat">
              <span className="hero-stat-icon">{stat.icon}</span>
              <div className="hero-stat-content">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="featured">
        <div className="section-header">
          <div className="section-title">
            <h2>Featured Projects</h2>
            <p>Select a project to explore the live demo</p>
          </div>
        </div>

        <div className="projects-grid">
          {allProjects.map(project => (
            <Link to={project.path} key={project.id} className="project-card">
              <div className="project-card-header">
                <span className="project-icon">
                  {projectIcons[project.id]}
                </span>
                <span className="project-badge">Live Demo</span>
              </div>
              <div className="project-card-body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <div className="project-card-footer">
                <div className="project-tags">
                  {project.tech.slice(0, 2).map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <span className="project-arrow">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="tech-stack">
        <div className="section-header">
          <div className="section-title">
            <h2>Tech Stack</h2>
            <p>Built with modern ML frameworks</p>
          </div>
        </div>
        <div className="tech-grid">
          {techStack.map(tech => (
            <div key={tech.name} className="tech-item">
              <span className="tech-icon">{tech.abbr}</span>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
