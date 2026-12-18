import { motion } from 'framer-motion'
import { FiArrowDownRight, FiDownload, FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi'
import { portfolioData } from '../data'

export default function Hero() {
  const { personal } = portfolioData

  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <span className="hero-badge">
            <FiMapPin size={14} />
            {personal.location}
          </span>

          <h1 className="hero-title">{personal.name}</h1>
          <p className="hero-tagline">{personal.tagline}</p>
          <p className="hero-intro">{personal.heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <FiArrowDownRight size={17} />
            </a>

            <a
              href={personal.resumeUrl}
              download="Asfina_Magi_Resume.pdf"
              className="btn btn-secondary"
            >
              <FiDownload size={16} />
              Download Resume
            </a>

            <div className="hero-socials">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <FiGithub size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <FiLinkedin size={18} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.aside
          className="hero-panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          aria-label="Profile quick overview"
        >
          <div className="hero-panel-header">
            <div className="hero-panel-dots">
              <span />
              <span />
              <span />
            </div>
            <span>profile.config.json</span>
          </div>

          <div className="hero-panel-list">
            <div className="hero-panel-item">
              <span className="hero-panel-key">degree</span>
              <span className="hero-panel-val">B.Tech CSE (AI/ML)</span>
            </div>
            <div className="hero-panel-item">
              <span className="hero-panel-key">university</span>
              <span className="hero-panel-val">Alliance University</span>
            </div>
            <div className="hero-panel-item">
              <span className="hero-panel-key">cgpa</span>
              <span className="hero-panel-val">8.01 / 10</span>
            </div>
            <div className="hero-panel-item">
              <span className="hero-panel-key">core_stack</span>
              <span className="hero-panel-val">Python, React, Node.js</span>
            </div>
            <div className="hero-panel-item">
              <span className="hero-panel-key">ai_focus</span>
              <span className="hero-panel-val">LangGraph, RAG, Scikit-learn</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
