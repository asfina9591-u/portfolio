import { motion } from 'framer-motion'
import { FiExternalLink, FiFolder, FiGithub } from 'react-icons/fi'
import { portfolioData } from '../data'

export default function Projects() {
  const { projects } = portfolioData

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / Projects</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Selected systems spanning agentic AI, industrial predictive maintenance, and full-stack web platforms.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="card project-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <div>
                <div className="project-top">
                  <span className="project-category">{project.category}</span>
                  <FiFolder size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
              </div>

              <div className="project-footer">
                <div className="project-tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <FiGithub size={16} />
                  View on GitHub
                  <FiExternalLink size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
