import { type JSX } from 'react'
import './App.css'

function App(): JSX.Element {
  return (
    <div className="app-container">

      {/* Hero Section */}
      <section className="hero-section">
        <h2 className="hero-subtitle">Full Stack Developer</h2>
        <h1 className="hero-title">Building Digital<br />Experiences</h1>
        <p className="hero-description">
          I design and build beautiful, high-performance web applications with a focus on
          user experience and modern technologies.
        </p>
        <a href="#projects" className="primary-button">View My Work</a>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <h2 className="section-title">Technical Expertise</h2>
        <div className="skills-grid">
          {['React', 'TypeScript', 'Node.js', 'CSS3', 'Git', 'UX Design','N8N','Next.js','AI Agents'].map((skill) => (
            <div key={skill} className="skill-item">
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects">
        <h2 className="section-title">Featured Work</h2>
        <div className="projects-grid">
          <div className="glass-card project-card">
            <h3>E-Commerce Dashboard</h3>
            <p>
              A comprehensive analytics dashboard for online retailers, featuring real-time data visualization
              and inventory management. Built with React and D3.js.
            </p>
            <a href="#" className="primary-button">View Case Study</a>
          </div>

          <div className="glass-card project-card">
            <h3>AI Task Manager</h3>
            <p>
              Productivity application leveraging machine learning to prioritize tasks and optimized schedules.
              Features a glassmorphism UI and offline sync.
            </p>
            <a href="#" className="primary-button">View Case Study</a>
          </div>
        </div>
      </section>

    </div>
  )
}

export default App