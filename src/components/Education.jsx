import { motion } from 'framer-motion'
import { portfolioData } from '../data'

export default function Education() {
  const { education } = portfolioData

  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 / Education</span>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="timeline">
          {education.map((edu, index) => (
            <motion.article
              key={`${edu.degree}-${edu.institution}`}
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
                    <h3 className="timeline-role">{edu.degree}</h3>
                    <p className="timeline-org">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>

                  <div className="timeline-meta">
                    <span className="education-score">{edu.score}</span>
                    <span className="timeline-date">{edu.period}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
