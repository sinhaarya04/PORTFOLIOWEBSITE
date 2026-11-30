import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { navLinks } from '../../data/navigation'

export default function Navbar() {
  const location = useLocation()

  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '16px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'linear-gradient(180deg, rgba(10,10,15,0.8) 0%, transparent 100%)',
      }}
    >
      <Link
        to="/"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: '1rem',
          letterSpacing: '2px',
          color: 'var(--text-primary)',
          transition: 'all 0.3s ease',
          textDecoration: 'none',
          position: 'relative',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--accent-primary)'
          e.currentTarget.style.textShadow = '0 0 20px rgba(99, 102, 241, 0.5)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--text-primary)'
          e.currentTarget.style.textShadow = 'none'
        }}
      >
        AS
      </Link>

      <div
        style={{
          display: 'flex',
          gap: '4px',
          padding: '6px 8px',
          borderRadius: '50px',
          background: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(20px) saturate(1.5)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
        }}
      >
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path
          return (
            <Link
              key={link.path}
              to={link.path}
              style={{
                padding: '8px 20px',
                borderRadius: '50px',
                fontSize: '0.8rem',
                fontWeight: 500,
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: '0.5px',
                color: isActive ? '#fff' : 'var(--text-secondary)',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(139, 92, 246, 0.15))'
                  : 'transparent',
                border: isActive ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = '#fff'
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--text-secondary)'
                  e.currentTarget.style.background = 'transparent'
                }
              }}
            >
              {link.label}
            </Link>
          )
        })}
      </div>
    </motion.nav>
  )
}
