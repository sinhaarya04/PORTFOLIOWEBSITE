import { useEffect, useRef, useState, useMemo, useCallback } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import { projects } from '../data/projects'

/* ═══════════════════════════════════════════
   CONSTANTS & SHARED STATE
   ═══════════════════════════════════════════ */

const WORLD_LENGTH = 200
const SCROLL_PAGES = 8
const MAX_TERRAIN = 4000

const ZONES = [
  { id: 'start', label: 'Start', start: 0, end: 0.08, km: 0 },
  { id: 'about', label: 'About', start: 0.1, end: 0.25, km: 1.2 },
  { id: 'projects', label: 'Projects', start: 0.28, end: 0.62, km: 3.4 },
  { id: 'research', label: 'Research', start: 0.65, end: 0.75, km: 5.8 },
  { id: 'resume', label: 'Resume', start: 0.76, end: 0.85, km: 6.8 },
  { id: 'contact', label: 'Contact', start: 0.87, end: 0.98, km: 8.2 },
]
const TOTAL_KM = 9.4

// Shared mutable state (avoids React re-renders in the 3D scene)
const gameState = {
  targetX: 0,
  currentX: 0,
  speed: 0,
  runCycle: 0,
}

/* ═══════════════════════════════════════════
   NOISE / TERRAIN
   ═══════════════════════════════════════════ */

function hash(x: number, z: number): number {
  let n = ((x * 374761393 + z * 668265263) | 0)
  n = (((n ^ (n >> 13)) * 1274126177) | 0)
  return ((n ^ (n >> 16)) >>> 0) / 4294967296
}

function noise2D(x: number, z: number): number {
  const ix = Math.floor(x), iz = Math.floor(z)
  const fx = x - ix, fz = z - iz
  const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz)
  const a = hash(ix, iz), b = hash(ix + 1, iz)
  const c = hash(ix, iz + 1), d = hash(ix + 1, iz + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

function getHeight(x: number, z: number): number {
  if (Math.abs(z) <= 1.5) return 0 // road is flat
  const dist = Math.abs(z) - 1.5
  const ramp = Math.min(1, dist / 2)
  const h = (noise2D(x * 0.04, z * 0.04) * 8 + noise2D(x * 0.1, z * 0.1) * 3 + noise2D(x * 0.02, z * 0.015) * 12 - 4)
  return Math.floor(h * ramp)
}

function getRoadY(x: number): number {
  return 0.5 // road surface Y
}

/* ═══════════════════════════════════════════
   3D: VOXEL CHARACTER
   ═══════════════════════════════════════════ */

function VoxelCharacter() {
  const group = useRef<THREE.Group>(null!)
  const body = useRef<THREE.Mesh>(null!)
  const head = useRef<THREE.Mesh>(null!)
  const lArm = useRef<THREE.Group>(null!)
  const rArm = useRef<THREE.Group>(null!)
  const lLeg = useRef<THREE.Group>(null!)
  const rLeg = useRef<THREE.Group>(null!)

  useFrame((_, delta) => {
    const spd = gameState.speed
    gameState.runCycle += spd * delta * 10
    const rc = gameState.runCycle
    const isRunning = spd > 0.5
    const bounce = isRunning ? Math.abs(Math.sin(rc * 2)) * 0.08 : Math.sin(Date.now() * 0.002) * 0.02

    // Position character at current world X
    group.current.position.x = gameState.currentX
    group.current.position.y = getRoadY(gameState.currentX) + bounce

    // Animate limbs
    const armSwing = isRunning ? Math.sin(rc + Math.PI) * 1.0 : 0
    const legSwing = isRunning ? Math.sin(rc) * 1.2 : 0

    if (lArm.current) lArm.current.rotation.x = armSwing
    if (rArm.current) rArm.current.rotation.x = -armSwing
    if (lLeg.current) lLeg.current.rotation.x = legSwing
    if (rLeg.current) rLeg.current.rotation.x = -legSwing
  })

  return (
    <group ref={group} rotation={[0, Math.PI / 2, 0]}>
      {/* Body */}
      <mesh ref={body} position={[0, 0.9, 0]}>
        <boxGeometry args={[0.5, 0.75, 0.35]} />
        <meshLambertMaterial color="#6366F1" />
      </mesh>
      {/* Head */}
      <mesh ref={head} position={[0, 1.6, 0]}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshLambertMaterial color="#fbbf24" />
      </mesh>
      {/* Eyes */}
      <mesh position={[0, 1.65, 0.28]}>
        <boxGeometry args={[0.35, 0.1, 0.02]} />
        <meshLambertMaterial color="#1e1b4b" />
      </mesh>
      {/* Left Arm */}
      <group ref={lArm} position={[-0.38, 1.15, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <boxGeometry args={[0.2, 0.55, 0.2]} />
          <meshLambertMaterial color="#fbbf24" />
        </mesh>
      </group>
      {/* Right Arm */}
      <group ref={rArm} position={[0.38, 1.15, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <boxGeometry args={[0.2, 0.55, 0.2]} />
          <meshLambertMaterial color="#fbbf24" />
        </mesh>
      </group>
      {/* Left Leg */}
      <group ref={lLeg} position={[-0.14, 0.45, 0]}>
        <mesh position={[0, -0.32, 0]}>
          <boxGeometry args={[0.22, 0.65, 0.22]} />
          <meshLambertMaterial color="#1e1b4b" />
        </mesh>
      </group>
      {/* Right Leg */}
      <group ref={rLeg} position={[0.14, 0.45, 0]}>
        <mesh position={[0, -0.32, 0]}>
          <boxGeometry args={[0.22, 0.65, 0.22]} />
          <meshLambertMaterial color="#1e1b4b" />
        </mesh>
      </group>
    </group>
  )
}

/* ═══════════════════════════════════════════
   3D: TERRAIN (InstancedMesh)
   ═══════════════════════════════════════════ */

function Terrain() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const col = useMemo(() => new THREE.Color(), [])
  const roadColor = new THREE.Color('#1a1045')
  const roadLine = new THREE.Color('#2d1b69')

  useFrame(() => {
    const mesh = meshRef.current
    if (!mesh) return
    let idx = 0
    const cx = Math.round(gameState.currentX)

    for (let x = cx - 30; x < cx + 50; x++) {
      for (let z = -14; z <= 14; z++) {
        const h = getHeight(x, z)
        dummy.position.set(x, h, z)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        mesh.setMatrixAt(idx, dummy.matrix)

        // Road coloring
        if (Math.abs(z) <= 1.5) {
          col.copy(Math.abs(z) < 0.3 ? roadLine : roadColor)
        } else {
          // Terrain color by height
          const t = Math.max(0, Math.min(1, (h + 6) / 16))
          col.set('#0e0e22').lerp(new THREE.Color('#3b1d8e'), t)
        }
        mesh.setColorAt!(idx, col)
        idx++
        if (idx >= MAX_TERRAIN) break
        // Fill below for cliff faces
        if (Math.abs(z) > 1.5 && h > 0) {
          for (let y = 0; y < h; y++) {
            dummy.position.set(x, y, z)
            dummy.updateMatrix()
            mesh.setMatrixAt(idx, dummy.matrix)
            col.set('#08081a')
            mesh.setColorAt!(idx, col)
            idx++
            if (idx >= MAX_TERRAIN) break
          }
        }
        if (idx >= MAX_TERRAIN) break
      }
      if (idx >= MAX_TERRAIN) break
    }

    mesh.count = idx
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, MAX_TERRAIN]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshLambertMaterial vertexColors />
    </instancedMesh>
  )
}

/* ═══════════════════════════════════════════
   3D: TREES
   ═══════════════════════════════════════════ */

function VoxelTree({ x, z }: { x: number; z: number }) {
  const h = getHeight(x, z)
  return (
    <group position={[x, h + 0.5, z]}>
      {/* Trunk */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[0.4, 2, 0.4]} />
        <meshLambertMaterial color="#3d2517" />
      </mesh>
      {/* Canopy layers */}
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[1.6, 1, 1.6]} />
        <meshLambertMaterial color="#065f46" />
      </mesh>
      <mesh position={[0, 3.3, 0]}>
        <boxGeometry args={[1.2, 0.8, 1.2]} />
        <meshLambertMaterial color="#047857" />
      </mesh>
      <mesh position={[0, 3.9, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshLambertMaterial color="#059669" />
      </mesh>
    </group>
  )
}

function Trees() {
  const positions = useMemo(() => {
    const arr: { x: number; z: number }[] = []
    for (let i = 0; i < 120; i++) {
      const x = i * 4 + hash(i, 999) * 3
      const side = hash(i, 888) > 0.5 ? 1 : -1
      const z = side * (3 + hash(i, 777) * 8)
      arr.push({ x, z })
    }
    return arr
  }, [])

  // Only render trees near the camera
  const [visible, setVisible] = useState<{ x: number; z: number }[]>([])

  useFrame(() => {
    const cx = gameState.currentX
    setVisible(positions.filter((t) => t.x > cx - 20 && t.x < cx + 50))
  })

  return (
    <>
      {visible.map((t, i) => (
        <VoxelTree key={`${t.x}-${t.z}`} x={t.x} z={t.z} />
      ))}
    </>
  )
}

/* ═══════════════════════════════════════════
   3D: CLOUDS
   ═══════════════════════════════════════════ */

function Cloud({ x, y, z }: { x: number; y: number; z: number }) {
  return (
    <group position={[x, y, z]}>
      <mesh><boxGeometry args={[2, 0.6, 1.5]} /><meshLambertMaterial color="#1e1e3f" transparent opacity={0.4} /></mesh>
      <mesh position={[1, 0.2, 0]}><boxGeometry args={[1.5, 0.5, 1.2]} /><meshLambertMaterial color="#1e1e3f" transparent opacity={0.35} /></mesh>
      <mesh position={[-0.8, 0.15, 0.3]}><boxGeometry args={[1.2, 0.5, 1]} /><meshLambertMaterial color="#1e1e3f" transparent opacity={0.3} /></mesh>
    </group>
  )
}

function Clouds() {
  const clouds = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      x: i * 20 - 50,
      y: 15 + hash(i, 111) * 10,
      z: (hash(i, 222) - 0.5) * 30,
      drift: hash(i, 333) * 0.3 + 0.1,
    })), [])

  const refs = useRef<THREE.Group[]>([])

  useFrame((state) => {
    refs.current.forEach((ref, i) => {
      if (ref) ref.position.x = clouds[i].x + Math.sin(state.clock.elapsedTime * clouds[i].drift) * 3
    })
  })

  return (
    <>
      {clouds.map((c, i) => (
        <group key={i} ref={(el) => { if (el) refs.current[i] = el }}>
          <Cloud x={c.x} y={c.y} z={c.z} />
        </group>
      ))}
    </>
  )
}

/* ═══════════════════════════════════════════
   3D: ZONE SIGNS (3D boxes along the road)
   ═══════════════════════════════════════════ */

function ZoneSign({ x, label }: { x: number; label: string }) {
  return (
    <group position={[x, 0.5, -2.5]}>
      {/* Post */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.15, 3, 0.15]} />
        <meshLambertMaterial color="#4c1d95" />
      </mesh>
      {/* Sign board */}
      <mesh position={[0, 3.2, 0]}>
        <boxGeometry args={[2.5, 0.8, 0.15]} />
        <meshLambertMaterial color="#2e1065" emissive="#4c1d95" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

/* ═══════════════════════════════════════════
   3D: CAMERA RIG
   ═══════════════════════════════════════════ */

function CameraRig() {
  const { camera } = useThree()
  const target = useMemo(() => new THREE.Vector3(), [])
  const camPos = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, delta) => {
    // Smooth follow
    gameState.currentX += (gameState.targetX - gameState.currentX) * Math.min(1, delta * 5)

    const cx = gameState.currentX
    camPos.set(cx - 6, 6, 10)
    target.set(cx + 4, 1.5, 0)

    camera.position.lerp(camPos, 0.08)
    camera.lookAt(target)
  })

  return null
}

/* ═══════════════════════════════════════════
   3D: GAME SCENE
   ═══════════════════════════════════════════ */

function GameScene() {
  return (
    <>
      {/* Sky color */}
      <color attach="background" args={['#060610']} />
      <fog attach="fog" args={['#060610', 30, 80]} />

      {/* Lighting */}
      <ambientLight intensity={0.4} color="#9A9AB0" />
      <directionalLight position={[30, 20, 10]} intensity={0.8} color="#8B5CF6" />
      <directionalLight position={[-10, 15, -5]} intensity={0.3} color="#6366F1" />
      <pointLight position={[gameState.currentX, 5, 0]} intensity={0.5} color="#A78BFA" distance={20} />

      <CameraRig />
      <VoxelCharacter />
      <Terrain />
      <Trees />
      <Clouds />

      {/* Zone signs */}
      {ZONES.filter((z) => z.id !== 'start').map((zone) => (
        <ZoneSign key={zone.id} x={zone.start * WORLD_LENGTH} label={zone.label} />
      ))}
    </>
  )
}

/* ═══════════════════════════════════════════
   HTML: CONTENT CARDS
   ═══════════════════════════════════════════ */

function ContentCard({ visible, children, style }: { visible: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: -30, filter: 'blur(4px)' }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'fixed', zIndex: 40, maxWidth: '500px', padding: '28px 32px',
            borderRadius: '20px', background: 'rgba(10,10,20,0.82)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.4)', pointerEvents: 'auto', ...style,
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function AboutContent({ visible }: { visible: boolean }) {
  return (
    <ContentCard visible={visible} style={{ top: '12%', right: '3%', maxWidth: '420px' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '4px', color: '#E8E8ED', fontFamily: "'Space Grotesk'" }}>About Me</h2>
      <p style={{ fontSize: '0.7rem', color: '#8B5CF6', letterSpacing: '2px', marginBottom: '14px', textTransform: 'uppercase', fontWeight: 500 }}>CS + Engineering @ Northeastern</p>
      <p style={{ fontSize: '0.85rem', color: '#9A9AB0', lineHeight: 1.7, marginBottom: '10px' }}>Dedicated junior pursuing CS & Engineering with minors in Computational Analytics and Business. Passionate about the intersection of technology and finance.</p>
      <p style={{ fontSize: '0.85rem', color: '#9A9AB0', lineHeight: 1.7 }}>Experienced in ML, DeFi, and algorithmic trading. Proficient in Python for data analysis, predictive models, and financial dashboards.</p>
    </ContentCard>
  )
}

function ProjectsContent({ visible, progress }: { visible: boolean; progress: number }) {
  const zoneProgress = Math.max(0, Math.min(1, (progress - 0.28) / 0.34))
  const visibleCount = Math.floor(zoneProgress * projects.length)
  return (
    <ContentCard visible={visible} style={{ top: '6%', right: '2%', maxWidth: '460px', maxHeight: '80vh', overflowY: 'auto' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '4px', color: '#E8E8ED', fontFamily: "'Space Grotesk'" }}>Projects</h2>
      <p style={{ fontSize: '0.65rem', color: '#5E5E73', marginBottom: '14px' }}>{visibleCount} / {projects.length} discovered</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {projects.slice(0, visibleCount).map((p) => (
          <a key={p.title} href={p.link} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', gap: '10px', padding: '8px', borderRadius: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', textDecoration: 'none', transition: 'all 0.2s', alignItems: 'center' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.08)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.15)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)' }}>
            <img src={p.image} alt="" style={{ width: '44px', height: '44px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0 }} onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#E8E8ED', marginBottom: '2px' }}>{p.title}</div>
              <div style={{ fontSize: '0.65rem', color: '#5E5E73', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.tags.join(' · ')}</div>
            </div>
            <span style={{ marginLeft: 'auto', fontSize: '0.65rem', color: '#6366F1', flexShrink: 0 }}>&rarr;</span>
          </a>
        ))}
      </div>
    </ContentCard>
  )
}

function ResearchContent({ visible }: { visible: boolean }) {
  return (
    <ContentCard visible={visible} style={{ top: '15%', right: '3%', maxWidth: '380px' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '14px', color: '#E8E8ED', fontFamily: "'Space Grotesk'" }}>Research</h2>
      <a href="/documents/research1.pdf" target="_blank" rel="noopener noreferrer" style={{ display: 'block', padding: '14px', borderRadius: '10px', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)', textDecoration: 'none', transition: 'all 0.3s' }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.12)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.06)' }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#C4B5FD', marginBottom: '4px' }}>Research Paper</div>
        <div style={{ fontSize: '0.7rem', color: '#5E5E73' }}>View PDF &rarr;</div>
      </a>
    </ContentCard>
  )
}

function ResumeContent({ visible }: { visible: boolean }) {
  return (
    <ContentCard visible={visible} style={{ top: '15%', right: '3%', maxWidth: '380px' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '14px', color: '#E8E8ED', fontFamily: "'Space Grotesk'" }}>Resume</h2>
      <a href="/documents/resume.pdf" target="_blank" rel="noopener noreferrer" style={{ display: 'block', padding: '14px', borderRadius: '10px', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)', textDecoration: 'none', transition: 'all 0.3s' }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.12)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.06)' }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#C4B5FD', marginBottom: '4px' }}>Download Resume</div>
        <div style={{ fontSize: '0.7rem', color: '#5E5E73' }}>View PDF &rarr;</div>
      </a>
    </ContentCard>
  )
}

function ContactContent({ visible }: { visible: boolean }) {
  return (
    <ContentCard visible={visible} style={{ top: '12%', right: '3%', maxWidth: '380px' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '14px', color: '#E8E8ED', fontFamily: "'Space Grotesk'" }}>Contact</h2>
      <p style={{ fontSize: '0.85rem', color: '#9A9AB0', marginBottom: '4px' }}><a href="mailto:sinha.arya@northeastern.edu" style={{ color: '#C4B5FD', textDecoration: 'none' }}>sinha.arya@northeastern.edu</a></p>
      <p style={{ fontSize: '0.85rem', color: '#9A9AB0', marginBottom: '16px' }}><a href="tel:+18572216160" style={{ color: '#9A9AB0', textDecoration: 'none' }}>+1 (857) 221-6160</a></p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {[{ l: 'GitHub', h: 'https://github.com/sinhaarya04' }, { l: 'LinkedIn', h: 'https://www.linkedin.com/in/aryan-sinha-a0b294242/' }, { l: 'Instagram', h: 'https://www.instagram.com/aryansinha_04/' }].map((s) => (
          <a key={s.l} href={s.h} target="_blank" rel="noopener noreferrer" style={{ padding: '6px 14px', borderRadius: '50px', fontSize: '0.72rem', fontWeight: 500, color: '#8B5CF6', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)', textDecoration: 'none', transition: 'all 0.3s' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.18)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.08)' }}>{s.l}</a>
        ))}
      </div>
      <a href="https://calendly.com/sinha-arya-northeastern/30min" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', padding: '10px 22px', borderRadius: '50px', fontWeight: 600, fontSize: '0.8rem', background: '#6366F1', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }}
        onMouseEnter={(e) => { e.currentTarget.style.background = '#8B5CF6' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = '#6366F1' }}>Schedule a Chat</a>
    </ContentCard>
  )
}

/* ═══════════════════════════════════════════
   HTML: HUD
   ═══════════════════════════════════════════ */

const hs: React.CSSProperties = { padding: '8px 14px', borderRadius: '12px', background: 'rgba(10,10,15,0.65)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.06)', minWidth: '70px' }
const hl: React.CSSProperties = { fontSize: '0.55rem', fontWeight: 500, color: '#5E5E73', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: "'Space Grotesk'" }
const hv: React.CSSProperties = { fontSize: '1.05rem', fontWeight: 700, color: '#E8E8ED', fontFamily: "'Space Grotesk'", marginTop: '2px' }
const hu: React.CSSProperties = { fontSize: '0.6rem', fontWeight: 400, color: '#5E5E73' }

function HUD({ progress, speed, zone }: { progress: number; speed: number; zone: string }) {
  const dist = progress * TOTAL_KM
  const elev = Math.max(0, Math.round(Math.abs(noise2D(progress * 20, 0.5)) * 150 + 50))
  return (
    <div style={{ position: 'fixed', top: '16px', left: '16px', zIndex: 50, display: 'flex', gap: '10px', pointerEvents: 'none' }}>
      <div style={hs}><div style={hl}>Distance</div><div style={hv}>{dist.toFixed(1)} <span style={hu}>km</span></div></div>
      <div style={hs}><div style={hl}>Speed</div><div style={hv}>{speed.toFixed(0)} <span style={hu}>km/h</span></div></div>
      <div style={hs}><div style={hl}>Elev.</div><div style={hv}>{elev} <span style={hu}>m</span></div></div>
      {zone && zone !== 'Start' && <div style={{ ...hs, borderColor: 'rgba(139,92,246,0.3)' }}><div style={{ ...hl, color: '#8B5CF6' }}>Zone</div><div style={{ ...hv, color: '#C4B5FD', fontSize: '0.82rem' }}>{zone}</div></div>}
    </div>
  )
}

function RouteBar({ progress }: { progress: number }) {
  return (
    <div style={{ position: 'fixed', bottom: '16px', left: '50%', transform: 'translateX(-50%)', zIndex: 50, display: 'flex', alignItems: 'center', gap: 0, padding: '8px 18px', borderRadius: '50px', background: 'rgba(10,10,15,0.65)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.06)', pointerEvents: 'none' }}>
      {ZONES.map((z, i) => (
        <div key={z.id} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: progress >= z.start ? '#8B5CF6' : 'rgba(255,255,255,0.1)', boxShadow: progress >= z.start ? '0 0 6px rgba(139,92,246,0.5)' : 'none', transition: 'all 0.3s' }} />
          <span style={{ fontSize: '0.5rem', color: progress >= z.start ? '#A78BFA' : '#3E3E53', fontFamily: "'Space Grotesk'", fontWeight: 500, letterSpacing: '0.8px', marginLeft: 3, marginRight: i < ZONES.length - 1 ? 3 : 0, textTransform: 'uppercase', transition: 'color 0.3s' }}>{z.label}</span>
          {i < ZONES.length - 1 && <div style={{ width: 22, height: 1, background: progress >= ZONES[i + 1].start ? 'rgba(139,92,246,0.4)' : 'rgba(255,255,255,0.05)', marginLeft: 3, transition: 'background 0.3s' }} />}
        </div>
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════════
   MAIN GAME
   ═══════════════════════════════════════════ */

export default function CyclingGame() {
  const [progress, setProgress] = useState(0)
  const [speed, setSpeed] = useState(0)
  const lastScroll = useRef(0)

  const handleScroll = useCallback(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const p = Math.max(0, Math.min(1, window.scrollY / max))
    setProgress(p)
    gameState.targetX = p * WORLD_LENGTH
    const delta = Math.abs(window.scrollY - lastScroll.current)
    lastScroll.current = window.scrollY
    gameState.speed = Math.min(40, delta * 0.8)
    setSpeed(gameState.speed)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    // Decay speed
    const interval = setInterval(() => {
      gameState.speed *= 0.92
      setSpeed(gameState.speed)
    }, 50)
    return () => { window.removeEventListener('scroll', handleScroll); clearInterval(interval) }
  }, [handleScroll])

  const zone = ZONES.find((z) => progress >= z.start && progress <= z.end)?.label || ''

  return (
    <>
      <div style={{ height: `${SCROLL_PAGES * 100}vh` }} />

      <div style={{ position: 'fixed', inset: 0, zIndex: 1 }}>
        <Canvas dpr={[1, 1.5]} gl={{ antialias: true }}>
          <GameScene />
        </Canvas>
      </div>

      {/* Hero */}
      <AnimatePresence>
        {progress < 0.09 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
            style={{ position: 'fixed', top: '8%', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', zIndex: 40, pointerEvents: 'none' }}>
            <h1 style={{ fontFamily: "'Space Grotesk'", fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 700, letterSpacing: '-2px', lineHeight: 0.95, background: 'linear-gradient(135deg, #fff 0%, #C4B5FD 50%, #8B5CF6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Aryan Sinha
            </h1>
            <p style={{ fontFamily: "'Space Grotesk'", fontSize: '1.1rem', color: '#9A9AB0', marginTop: '10px', letterSpacing: '1px' }}>Aspiring Quant</p>
            <p style={{ fontSize: '0.75rem', color: '#5E5E73', marginTop: '16px' }}>scroll to run &darr;</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content sections */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 30, pointerEvents: 'none' }}>
        <AboutContent visible={progress >= 0.1 && progress <= 0.27} />
        <ProjectsContent visible={progress >= 0.28 && progress <= 0.64} progress={progress} />
        <ResearchContent visible={progress >= 0.65 && progress <= 0.74} />
        <ResumeContent visible={progress >= 0.76 && progress <= 0.86} />
        <ContactContent visible={progress >= 0.87} />
      </div>

      <HUD progress={progress} speed={speed} zone={zone} />
      <RouteBar progress={progress} />

      <div style={{ position: 'fixed', bottom: '50px', right: '16px', fontSize: '0.5rem', color: '#3E3E53', fontStyle: 'italic', letterSpacing: '1px', zIndex: 50, pointerEvents: 'none' }}>
        strava streak {'>'} github streak
      </div>
    </>
  )
}
