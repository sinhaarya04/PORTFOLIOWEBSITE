import { motion } from 'framer-motion'
import PageTransition from '../layouts/PageTransition'
import { projects } from '../data/projects'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.4 },
  },
}

const item = {
  hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function ProjectsPage() {
  return (
    <PageTransition>
      <div
        style={{
          minHeight: '100vh',
          padding: '140px 20px 80px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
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
            Work
          </p>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 2.8rem)',
              fontWeight: 700,
            }}
          >
            Projects
          </h1>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '20px',
          }}
        >
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              whileHover={{
                y: -8,
                transition: { duration: 0.25, ease: 'easeOut' },
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                borderRadius: '20px',
                cursor: 'pointer',
                textDecoration: 'none',
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease, background 0.4s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                const colors = ['rgba(99,102,241,0.15)', 'rgba(139,92,246,0.15)', 'rgba(192,132,252,0.12)']
                const color = colors[index % 3]
                e.currentTarget.style.borderColor = colors[index % 3].replace('0.15', '0.3').replace('0.12', '0.25')
                e.currentTarget.style.boxShadow = `0 12px 40px ${color}, inset 0 1px 0 rgba(255,255,255,0.05)`
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'
              }}
            >
              {/* Image */}
              <div
                style={{
                  width: '100%',
                  height: '190px',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, rgba(15,15,30,0.8), rgba(30,20,60,0.4))',
                  position: 'relative',
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease, opacity 0.3s ease',
                    opacity: 0.85,
                  }}
                  onMouseEnter={(e) => {
                    ;(e.target as HTMLImageElement).style.transform = 'scale(1.05)'
                    ;(e.target as HTMLImageElement).style.opacity = '1'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.target as HTMLImageElement).style.transform = 'scale(1)'
                    ;(e.target as HTMLImageElement).style.opacity = '0.85'
                  }}
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
                {/* Gradient overlay on image */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60px',
                    background: 'linear-gradient(transparent, rgba(10,10,15,0.9))',
                    pointerEvents: 'none',
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '20px 24px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    marginBottom: '10px',
                    color: 'var(--text-primary)',
                    lineHeight: 1.3,
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    flex: 1,
                    marginBottom: '16px',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {project.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: '3px 10px',
                        borderRadius: '50px',
                        fontSize: '0.65rem',
                        fontWeight: 500,
                        letterSpacing: '0.3px',
                        color: 'var(--accent-secondary)',
                        background: 'rgba(139, 92, 246, 0.08)',
                        border: '1px solid rgba(139, 92, 246, 0.12)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                  <span
                    style={{
                      marginLeft: 'auto',
                      fontSize: '0.7rem',
                      color: 'var(--text-tertiary)',
                      fontWeight: 500,
                    }}
                  >
                    {project.linkLabel} &rarr;
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </PageTransition>
  )
}
