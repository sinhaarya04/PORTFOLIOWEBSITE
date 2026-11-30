import { motion } from 'framer-motion'
import PageTransition from '../layouts/PageTransition'

export default function ResearchPage() {
  return (
    <PageTransition>
      <div
        style={{
          minHeight: '100vh',
          padding: '140px 20px 40px',
          maxWidth: '900px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontSize: 'clamp(2rem, 5vw, 2.5rem)',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          Research
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass"
          style={{
            width: '100%',
            height: '80vh',
            borderRadius: '16px',
            overflow: 'hidden',
          }}
        >
          <iframe
            src="/documents/research1.pdf#zoom=100"
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
            }}
            title="Research Paper"
          />
        </motion.div>

        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          href="/documents/research1.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            marginTop: '20px',
            padding: '10px 24px',
            borderRadius: '50px',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--accent-primary)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
          }}
        >
          Download PDF
        </motion.a>
      </div>
    </PageTransition>
  )
}
