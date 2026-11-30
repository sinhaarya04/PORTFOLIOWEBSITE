import { useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import PageTransition from '../layouts/PageTransition'

/* ─── Route waypoints (the "stops" on the cycling path) ─── */
const waypoints = [
  { label: 'About', path: '/about', x: 18, y: 52 },
  { label: 'Projects', path: '/projects', x: 38, y: 35 },
  { label: 'Research', path: '/research', x: 58, y: 55 },
  { label: 'Resume', path: '/resume', x: 75, y: 38 },
  { label: 'Contact', path: '/contact', x: 90, y: 50 },
]

/* ─── SVG Cyclist Component ─── */
function Cyclist({ progress }: { progress: number }) {
  const pathRef = useRef<SVGPathElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, angle: 0 })

  useEffect(() => {
    if (!pathRef.current) return
    const len = pathRef.current.getTotalLength()
    const pt = pathRef.current.getPointAtLength(progress * len)
    const pt2 = pathRef.current.getPointAtLength(Math.min(progress * len + 2, len))
    const angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * (180 / Math.PI)
    setPos({ x: pt.x, y: pt.y, angle })
  }, [progress])

  const routePath = 'M 30,350 C 100,320 150,200 250,220 C 350,240 380,150 480,180 C 580,210 620,300 720,270 C 820,240 850,180 950,210 C 1050,240 1080,290 1150,270'

  return (
    <svg
      viewBox="0 0 1200 420"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '55vh',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="10%" stopColor="#6366F1" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.25" />
          <stop offset="90%" stopColor="#6366F1" stopOpacity="0.15" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <linearGradient id="roadGlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="15%" stopColor="#8B5CF6" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.7" />
          <stop offset="85%" stopColor="#8B5CF6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="bigGlow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="waypointGlow">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cyclistAura">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#6366F1" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Hidden path for cyclist motion */}
      <path ref={pathRef} d={routePath} fill="none" stroke="none" />

      {/* Road - wide faded stroke */}
      <motion.path
        d={routePath}
        fill="none"
        stroke="url(#roadGrad)"
        strokeWidth="40"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.5, delay: 1.5, ease: 'easeInOut' }}
      />

      {/* Road center line - bright thin stroke */}
      <motion.path
        d={routePath}
        fill="none"
        stroke="url(#roadGlowGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        filter="url(#glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.5, delay: 1.7, ease: 'easeInOut' }}
      />

      {/* Dashed guide lines */}
      <motion.path
        d={routePath}
        fill="none"
        stroke="#6366F1"
        strokeWidth="0.5"
        strokeDasharray="8 16"
        strokeLinecap="round"
        opacity={0.3}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.5, delay: 1.9, ease: 'easeInOut' }}
      />

      {/* Cyclist with aura */}
      {progress > 0 && (
        <g transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.angle})`}>
          {/* Big aura glow */}
          <circle r="30" fill="url(#cyclistAura)" />
          {/* Small bright core */}
          <circle r="8" fill="url(#cyclistAura)" filter="url(#glow)" />

          {/* Cyclist body */}
          <g transform="scale(1.1) translate(-10, -16)">
            {/* Back wheel */}
            <circle cx="3" cy="14" r="5" fill="none" stroke="#A78BFA" strokeWidth="1.2" opacity={0.9} />
            <circle cx="3" cy="14" r="1" fill="#A78BFA" opacity={0.5} />
            {/* Front wheel */}
            <circle cx="21" cy="14" r="5" fill="none" stroke="#A78BFA" strokeWidth="1.2" opacity={0.9} />
            <circle cx="21" cy="14" r="1" fill="#A78BFA" opacity={0.5} />
            {/* Spokes hint */}
            <line x1="3" y1="9" x2="3" y2="19" stroke="#8B5CF6" strokeWidth="0.3" opacity={0.4} />
            <line x1="-2" y1="14" x2="8" y2="14" stroke="#8B5CF6" strokeWidth="0.3" opacity={0.4} />
            <line x1="21" y1="9" x2="21" y2="19" stroke="#8B5CF6" strokeWidth="0.3" opacity={0.4} />
            <line x1="16" y1="14" x2="26" y2="14" stroke="#8B5CF6" strokeWidth="0.3" opacity={0.4} />
            {/* Frame */}
            <line x1="3" y1="14" x2="12" y2="5" stroke="#C4B5FD" strokeWidth="1.2" />
            <line x1="12" y1="5" x2="21" y2="14" stroke="#C4B5FD" strokeWidth="1.2" />
            <line x1="12" y1="5" x2="7" y2="14" stroke="#C4B5FD" strokeWidth="0.8" />
            <line x1="17" y1="10" x2="7" y2="14" stroke="#C4B5FD" strokeWidth="0.8" />
            {/* Seat */}
            <line x1="10" y1="4" x2="14" y2="4" stroke="#DDD6FE" strokeWidth="1.5" strokeLinecap="round" />
            {/* Handlebars */}
            <line x1="18" y1="5" x2="21" y2="4" stroke="#DDD6FE" strokeWidth="1" strokeLinecap="round" />
            {/* Rider - torso */}
            <line x1="12" y1="5" x2="15" y2="-2" stroke="#E0E0F0" strokeWidth="1.5" strokeLinecap="round" />
            {/* Arms */}
            <line x1="14" y1="0" x2="19" y2="4" stroke="#E0E0F0" strokeWidth="1" strokeLinecap="round" />
            {/* Head */}
            <circle cx="15" cy="-4" r="2.5" fill="#E0E0F0" />
            {/* Helmet visor */}
            <path d="M13,-5 Q15,-7 17,-5" fill="none" stroke="#8B5CF6" strokeWidth="0.8" />
            {/* Legs (pedaling motion) */}
            <line x1="10" y1="7" x2="7" y2="14" stroke="#E0E0F0" strokeWidth="1" strokeLinecap="round" />
            <line x1="10" y1="7" x2="12" y2="13" stroke="#E0E0F0" strokeWidth="1" strokeLinecap="round" />
          </g>

          {/* Speed lines */}
          <line x1="-20" y1="-2" x2="-35" y2="-2" stroke="#8B5CF6" strokeWidth="0.5" opacity={0.3} />
          <line x1="-18" y1="2" x2="-30" y2="2" stroke="#8B5CF6" strokeWidth="0.5" opacity={0.2} />
          <line x1="-22" y1="6" x2="-32" y2="6" stroke="#8B5CF6" strokeWidth="0.5" opacity={0.15} />
        </g>
      )}
    </svg>
  )
}

/* ─── Main Landing Page ─── */

export default function LandingPage() {
  const navigate = useNavigate()
  const progress = useMotionValue(0)
  const [progressVal, setProgressVal] = useState(0)
  const [hoveredWaypoint, setHoveredWaypoint] = useState<string | null>(null)

  useEffect(() => {
    // Start the cycling animation after a delay
    const timeout = setTimeout(() => {
      animate(progress, 1, {
        duration: 14,
        repeat: Infinity,
        ease: 'linear',
      })
    }, 2500)

    const unsub = progress.on('change', (v) => setProgressVal(v))
    return () => {
      clearTimeout(timeout)
      unsub()
    }
  }, [progress])

  return (
    <PageTransition>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          textAlign: 'center',
          padding: '20px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top decoration */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
          style={{
            width: '60px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, var(--accent-primary), transparent)',
            marginBottom: '28px',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.8rem',
            fontWeight: 500,
            color: 'var(--accent-primary)',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          Portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(3.5rem, 10vw, 7rem)',
            fontWeight: 700,
            letterSpacing: '-3px',
            lineHeight: 0.95,
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #ffffff 0%, #c4b5fd 40%, #8B5CF6 70%, #6366F1 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Aryan
          <br />
          Sinha
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          style={{
            width: '100px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, var(--accent-secondary), var(--accent-primary), transparent)',
            margin: '16px 0',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
            fontWeight: 600,
            color: 'var(--text-primary)',
            letterSpacing: '1px',
            marginBottom: '6px',
          }}
        >
          Aspiring Quant
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.15 }}
          style={{
            fontSize: '0.9rem',
            color: 'var(--text-tertiary)',
            maxWidth: '440px',
            lineHeight: 1.7,
            marginBottom: '24px',
          }}
        >
          CS + Engineering at Northeastern, building data-driven solutions in finance & AI.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          whileHover={{
            scale: 1.06,
            boxShadow: '0 0 40px rgba(99, 102, 241, 0.35), inset 0 0 20px rgba(99, 102, 241, 0.08)',
          }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/about')}
          style={{
            padding: '14px 44px',
            background: 'rgba(99, 102, 241, 0.08)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            borderRadius: '50px',
            color: '#c4b5fd',
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.85rem',
            fontWeight: 600,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(99, 102, 241, 0.15)'
            e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.5)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(99, 102, 241, 0.08)'
            e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.25)'
          }}
        >
          Explore
        </motion.button>

        {/* ═══ CYCLING PATH + WAYPOINTS ═══ */}
        <Cyclist progress={progressVal} />

        {/* Waypoint labels (HTML overlay on top of SVG) */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '55vh',
            pointerEvents: 'none',
          }}
        >
          {waypoints.map((wp, i) => (
            <motion.div
              key={wp.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.0 + i * 0.15, type: 'spring', stiffness: 200 }}
              style={{
                position: 'absolute',
                left: `${wp.x}%`,
                top: `${wp.y}%`,
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'auto',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
              }}
              onMouseEnter={() => setHoveredWaypoint(wp.label)}
              onMouseLeave={() => setHoveredWaypoint(null)}
              onClick={() => navigate(wp.path)}
            >
              {/* Glowing dot */}
              <motion.div
                animate={{
                  boxShadow: hoveredWaypoint === wp.label
                    ? '0 0 20px rgba(139, 92, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.4)'
                    : '0 0 10px rgba(139, 92, 246, 0.4), 0 0 20px rgba(139, 92, 246, 0.2)',
                  scale: hoveredWaypoint === wp.label ? 1.4 : 1,
                }}
                transition={{ duration: 0.3 }}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #C4B5FD 0%, #8B5CF6 60%, #6366F1 100%)',
                  border: '1.5px solid rgba(196, 181, 253, 0.5)',
                }}
              />
              {/* Pulse ring */}
              <motion.div
                animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                style={{
                  position: 'absolute',
                  top: 0,
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  border: '1px solid #8B5CF6',
                }}
              />
              {/* Label */}
              <motion.span
                animate={{
                  color: hoveredWaypoint === wp.label ? '#C4B5FD' : '#6366F1',
                  textShadow: hoveredWaypoint === wp.label ? '0 0 12px rgba(139,92,246,0.6)' : 'none',
                }}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.3s ease',
                }}
              >
                {wp.label}
              </motion.span>
            </motion.div>
          ))}
        </div>

        {/* Strava note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ duration: 1.5, delay: 3.5 }}
          style={{
            position: 'absolute',
            bottom: '20px',
            fontSize: '0.6rem',
            color: 'var(--accent-secondary)',
            fontStyle: 'italic',
            letterSpacing: '1.5px',
          }}
        >
          strava streak {'>'} github streak
        </motion.p>
      </div>
    </PageTransition>
  )
}
