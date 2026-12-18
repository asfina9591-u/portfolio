import { motion } from 'framer-motion'
import { FiCode, FiCpu, FiGlobe, FiTool } from 'react-icons/fi'
import { portfolioData } from '../data'

const iconMap = {
  code: <FiCode />,
  web: <FiGlobe />,
  ai: <FiCpu />,
  tools: <FiTool />,
}

export default function Skills() {
  const { skills } = portfolioData

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 / Skills</span>
          <h2 className="section-title">Technical Toolkit</h2>
          <p className="section-subtitle">
            Languages, frameworks, AI/ML workflows, and cloud tools I use to design and ship projects.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              className="card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <div className="skill-card-header">
                <span className="skill-icon" aria-hidden="true">
                  {iconMap[group.icon] || <FiCode />}
                </span>
                <h3 className="skill-category-title">{group.category}</h3>
              </div>

              <div className="skill-chips">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
