import { ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/navigation/Navbar'
import SceneManager from '../components/three/SceneManager'

interface Props {
  children: ReactNode
}

export default function RootLayout({ children }: Props) {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <>
      {/* Persistent 3D Canvas - never unmounts */}
      <div className="canvas-container">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
        >
          <SceneManager />
        </Canvas>
      </div>

      {/* HTML content overlay */}
      <div className="html-overlay">
        {!isLanding && <Navbar />}
        {children}
      </div>
    </>
  )
}
