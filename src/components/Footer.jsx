import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { portfolioData } from '../data'

export default function Footer() {
  const { personal } = portfolioData
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} {personal.name}. Built with React & Vite.
        </p>

        <div className="footer-socials">
          <a
            href={`mailto:${personal.email}`}
            className="icon-btn"
            aria-label="Send email"
            title="Email"
          >
            <FiMail size={17} />
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <FiGithub size={17} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FiLinkedin size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
