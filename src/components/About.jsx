import { motion } from 'framer-motion'
import { portfolioData } from '../data'

export default function About() {
  const { personal } = portfolioData

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 / About</span>
          <h2 className="section-title">Professional Summary</h2>
        </div>

        <motion.div
          className="about-grid"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
        >
          <p className="about-text">{personal.summary}</p>

          <div className="about-highlights">
            {personal.highlights.map((item) => (
              <div key={item.label} className="card highlight-card">
                <span className="highlight-label">{item.label}</span>
                <span className="highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
