import { motion } from 'framer-motion'
import PageTransition from '../layouts/PageTransition'

export default function ContactPage() {
  return (
    <PageTransition>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          padding: '140px 20px 40px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass"
          style={{
            padding: '48px 40px',
            borderRadius: '24px',
            textAlign: 'center',
            maxWidth: '480px',
            width: '100%',
          }}
        >
          <img
            src="/images/aryansinha.png"
            alt="Aryan Sinha"
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '12px',
              objectFit: 'cover',
              margin: '0 auto 24px',
              border: '2px solid var(--surface-glass-border)',
            }}
          />

          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '24px' }}>
            Get In Touch
          </h2>

          <div style={{ marginBottom: '28px' }}>
            <p style={{ marginBottom: '12px' }}>
              <a
                href="mailto:sinha.arya@northeastern.edu"
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                sinha.arya@northeastern.edu
              </a>
            </p>
            <p>
              <a
                href="tel:+18572216160"
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                +1 (857) 221-6160
              </a>
            </p>
          </div>

          {/* Social Icons */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              marginBottom: '32px',
            }}
          >
            {[
              {
                href: 'https://www.instagram.com/aryansinha_04/',
                label: 'Instagram',
                icon: (
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zm0-2.163c-3.272 0-3.662.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.285-.073 1.675-.073 4.947s.014 3.662.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.285.059 1.675.073 4.947.073s3.662-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.285.073-1.675.073-4.947s-.014-3.662-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.285-.059-1.675-.073-4.947-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.44-1.441-1.44z" />
                  </svg>
                ),
              },
              {
                href: 'https://www.linkedin.com/in/aryan-sinha-a0b294242/',
                label: 'LinkedIn',
                icon: (
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                ),
              },
              {
                href: 'https://github.com/sinhaarya04',
                label: 'GitHub',
                icon: (
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                ),
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={social.label}
                style={{
                  color: 'var(--text-secondary)',
                  transition: 'color 0.3s ease, transform 0.3s ease',
                  display: 'inline-flex',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent-primary)'
                  e.currentTarget.style.transform = 'scale(1.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <a
            href="https://calendly.com/sinha-arya-northeastern/30min"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '12px 28px',
              borderRadius: '50px',
              fontWeight: 600,
              fontSize: '0.9rem',
              fontFamily: "'Space Grotesk', sans-serif",
              background: 'var(--accent-primary)',
              color: '#fff',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--accent-secondary)'
              e.currentTarget.style.transform = 'scale(1.05)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(99, 102, 241, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--accent-primary)'
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Schedule a Chat
          </a>
        </motion.div>
      </div>
    </PageTransition>
  )
}
