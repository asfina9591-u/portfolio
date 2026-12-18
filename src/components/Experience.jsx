import { motion } from 'framer-motion'
import { portfolioData } from '../data'

export default function Experience() {
  const { experience } = portfolioData

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 / Experience</span>
          <h2 className="section-title">Internships & Job Simulations</h2>
          <p className="section-subtitle">
            Applied industry experience across machine learning, full-stack engineering, and data analytics.
          </p>
        </div>

        <div className="timeline">
          {experience.map((item, index) => (
            <motion.article
              key={`${item.role}-${item.organization}`}
              className="timeline-item"
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-org">
                      {item.organization} · {item.location}
                    </p>
                  </div>

                  <div className="timeline-meta">
                    <span className="tag">{item.type}</span>
                    <span className="timeline-date">{item.period}</span>
                  </div>
                </div>

                <ul className="timeline-bullets">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
