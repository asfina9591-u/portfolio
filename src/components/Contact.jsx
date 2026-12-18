import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi'
import { portfolioData } from '../data'

export default function Contact() {
  const { personal, contactForm } = portfolioData
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: '', text: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus({ type: '', text: '' })

    const endpoint = contactForm.formspreeEndpoint
    const isPlaceholder = !endpoint || endpoint.includes('YOUR_FORMSPREE_ID')

    if (isPlaceholder) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
      setStatus({
        type: 'info',
        text: 'Opened your mail client! To send directly in-page, replace YOUR_FORMSPREE_ID in src/data.js.',
      })
      setSubmitting(false)
      return
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent successfully.',
        })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus({
          type: 'error',
          text: `Could not send right now. Please email me directly at ${personal.email}.`,
        })
      }
    } catch {
      setStatus({
        type: 'error',
        text: `Network error. Please reach out directly at ${personal.email}.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">07 / Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Interested in collaborating on AI/ML, data science, or full-stack engineering? Let’s connect.
          </p>
        </div>

        <motion.div
          className="contact-grid"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
        >
          <div className="contact-info">
            <a href={`mailto:${personal.email}`} className="card contact-item">
              <span className="contact-item-icon" aria-hidden="true">
                <FiMail />
              </span>
              <div>
                <span className="contact-item-label">Email</span>
                <span className="contact-item-value">{personal.email}</span>
              </div>
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card contact-item"
            >
              <span className="contact-item-icon" aria-hidden="true">
                <FiLinkedin />
              </span>
              <div>
                <span className="contact-item-label">LinkedIn</span>
                <span className="contact-item-value">{personal.linkedinHandle}</span>
              </div>
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card contact-item"
            >
              <span className="contact-item-icon" aria-hidden="true">
                <FiGithub />
              </span>
              <div>
                <span className="contact-item-label">GitHub</span>
                <span className="contact-item-value">{personal.githubHandle}</span>
              </div>
            </a>
          </div>

          <form className="card contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                className="form-input"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                className="form-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder="Tell me about an opportunity or project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <FiSend size={16} />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>

            {status.text && (
              <p className="form-status" role="status">
                {status.text}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  )
}
