import { motion } from 'framer-motion'
import PageTransition from '../layouts/PageTransition'

const stats = [
  { label: 'Projects', value: '12+' },
  { label: 'Hackathons', value: '3' },
  { label: 'Languages', value: '5+' },
  { label: 'Focus', value: 'Quant' },
]

export default function AboutPage() {
  return (
    <PageTransition>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minHeight: '100vh',
          padding: '140px 20px 80px',
          maxWidth: '860px',
          margin: '0 auto',
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <p
            style={{
              fontSize: '0.8rem',
              fontWeight: 500,
              color: 'var(--accent-primary)',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            About
          </p>
          <h1
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              background: 'linear-gradient(135deg, #E8E8ED 0%, #8B5CF6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Aspiring Quant
          </h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: '1rem', marginTop: '8px' }}>
            CS + Engineering @ Northeastern University
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            display: 'flex',
            gap: '16px',
            marginBottom: '40px',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              style={{
                padding: '16px 24px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.06)',
                textAlign: 'center',
                minWidth: '100px',
              }}
            >
              <div
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: 'var(--accent-primary)',
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '4px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bio card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{
            padding: '40px',
            width: '100%',
            borderRadius: '24px',
            background: 'rgba(255, 255, 255, 0.02)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            boxShadow: '0 8px 40px rgba(0, 0, 0, 0.2)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative gradient line at top */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '10%',
              right: '10%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, var(--accent-primary), transparent)',
            }}
          />

          <h2
            style={{
              fontSize: '1.3rem',
              fontWeight: 600,
              marginBottom: '24px',
              color: 'var(--accent-primary)',
              letterSpacing: '0.5px',
            }}
          >
            About Me
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              lineHeight: 1.85,
              marginBottom: '20px',
              fontSize: '0.95rem',
            }}
          >
            I am a dedicated and analytical junior at Northeastern University, pursuing a degree in
            Computer Science and Engineering while minoring in Computational Analytics and Business
            Administration. My core passion lies at the dynamic intersection of technology and finance,
            where I am driven to build sophisticated, data-driven solutions to complex problems.
          </p>
          <p
            style={{
              color: 'var(--text-secondary)',
              lineHeight: 1.85,
              fontSize: '0.95rem',
            }}
          >
            My project experience in machine learning, decentralized finance (DeFi), and algorithmic
            trading has provided me with a strong foundation in both theoretical concepts and practical
            application. I am proficient in Python for data analysis, building predictive models, and
            developing financial dashboards. I am always eager to explore new technologies and
            methodologies to push the boundaries of what's possible in quantitative finance and
            artificial intelligence.
          </p>
        </motion.div>
      </div>
    </PageTransition>
  )
}
