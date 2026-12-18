import { motion } from 'framer-motion'
import { FiAward, FiStar } from 'react-icons/fi'
import { portfolioData } from '../data'

export default function Certifications() {
  const { certifications, achievements } = portfolioData

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">06 / Credentials</span>
          <h2 className="section-title">Certifications & Achievements</h2>
        </div>

        <div className="cert-subsection">
          <h3 className="subsection-label">
            <FiAward style={{ color: 'var(--accent)' }} />
            Certifications
          </h3>

          <div className="certs-grid">
            {certifications.map((cert, index) => (
              <motion.div
                key={`${cert.issuer}-${cert.title}`}
                className="card cert-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <div>
                  <span className="cert-issuer">{cert.issuer}</span>
                  <h4 className="cert-title">{cert.title}</h4>
                </div>
                <div>
                  <span className="tag">{cert.badge}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="cert-subsection">
          <h3 className="subsection-label">
            <FiStar style={{ color: 'var(--accent)' }} />
            Achievements
          </h3>

          <div className="achievements-grid">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                className="card achievement-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <div>
                  <span className="tag">{item.tag}</span>
                </div>
                <h4 className="achievement-title">{item.title}</h4>
                <p className="achievement-desc">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
