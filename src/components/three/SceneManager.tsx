import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment, Stars } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { useLocation } from 'react-router-dom'
import * as THREE from 'three'

/* ─── Animated Gradient Background ─── */

const gradientConfigs: Record<string, { color1: string; color2: string; color3: string; speed: number; intensity: number }> = {
  '/':        { color1: '#0f0024', color2: '#1a0a3e', color3: '#2d1b69', speed: 0.4, intensity: 1.0 },
  '/about':   { color1: '#0a0a1a', color2: '#0d1b3e', color3: '#1a1040', speed: 0.2, intensity: 0.7 },
  '/projects':{ color1: '#08081a', color2: '#0f1530', color3: '#1a1040', speed: 0.15, intensity: 0.5 },
  '/resume':  { color1: '#08081a', color2: '#0f1228', color3: '#141420', speed: 0.08, intensity: 0.4 },
  '/research':{ color1: '#08081a', color2: '#0f1228', color3: '#141420', speed: 0.08, intensity: 0.4 },
  '/contact': { color1: '#0f0020', color2: '#200a40', color3: '#1a1050', speed: 0.25, intensity: 0.8 },
}

function AnimatedBackground() {
  const meshRef = useRef<THREE.Mesh>(null)
  const location = useLocation()
  const { viewport } = useThree()

  const config = gradientConfigs[location.pathname] || gradientConfigs['/']

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(1, 1) },
      u_color1: { value: new THREE.Color(config.color1) },
      u_color2: { value: new THREE.Color(config.color2) },
      u_color3: { value: new THREE.Color(config.color3) },
      u_speed: { value: config.speed },
      u_intensity: { value: config.intensity },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    [],
  )

  useFrame((state) => {
    if (!uniforms) return
    uniforms.u_time.value = state.clock.elapsedTime
    const target = gradientConfigs[location.pathname] || gradientConfigs['/']
    uniforms.u_color1.value.lerp(new THREE.Color(target.color1), 0.015)
    uniforms.u_color2.value.lerp(new THREE.Color(target.color2), 0.015)
    uniforms.u_color3.value.lerp(new THREE.Color(target.color3), 0.015)
    uniforms.u_speed.value += (target.speed - uniforms.u_speed.value) * 0.02
    uniforms.u_intensity.value += (target.intensity - uniforms.u_intensity.value) * 0.02
    uniforms.u_resolution.value.set(viewport.width, viewport.height)
    const { x, y } = state.pointer
    uniforms.u_mouse.value.lerp(new THREE.Vector2((x + 1) / 2, (y + 1) / 2), 0.03)
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -2]} scale={[viewport.width * 1.2, viewport.height * 1.2, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          precision highp float;
          uniform float u_time;
          uniform vec2 u_resolution;
          uniform vec3 u_color1;
          uniform vec3 u_color2;
          uniform vec3 u_color3;
          uniform float u_speed;
          uniform float u_intensity;
          uniform vec2 u_mouse;
          varying vec2 vUv;

          vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
          vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
          vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
          vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
          float snoise(vec3 v){
            const vec2 C=vec2(1./6.,1./3.);
            const vec4 D=vec4(0.,.5,1.,2.);
            vec3 i=floor(v+dot(v,C.yyy));
            vec3 x0=v-i+dot(i,C.xxx);
            vec3 g=step(x0.yzx,x0.xyz);
            vec3 l=1.-g;
            vec3 i1=min(g.xyz,l.zxy);
            vec3 i2=max(g.xyz,l.zxy);
            vec3 x1=x0-i1+C.xxx;
            vec3 x2=x0-i2+C.yyy;
            vec3 x3=x0-D.yyy;
            i=mod289(i);
            vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
            float n_=.142857142857;
            vec3 ns=n_*D.wyz-D.xzx;
            vec4 j=p-49.*floor(p*ns.z*ns.z);
            vec4 x_=floor(j*ns.z);
            vec4 y_=floor(j-7.*x_);
            vec4 x=x_*ns.x+ns.yyyy;
            vec4 y=y_*ns.x+ns.yyyy;
            vec4 h=1.-abs(x)-abs(y);
            vec4 b0=vec4(x.xy,y.xy);
            vec4 b1=vec4(x.zw,y.zw);
            vec4 s0=floor(b0)*2.+1.;
            vec4 s1=floor(b1)*2.+1.;
            vec4 sh=-step(h,vec4(0.));
            vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
            vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
            vec3 p0=vec3(a0.xy,h.x);
            vec3 p1=vec3(a0.zw,h.y);
            vec3 p2=vec3(a1.xy,h.z);
            vec3 p3=vec3(a1.zw,h.w);
            vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
            p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
            vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
            m=m*m;
            return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
          }

          void main(){
            vec2 uv=vUv;
            float t=u_time*u_speed;

            // Dramatic flowing noise - multiple octaves
            float n1=snoise(vec3(uv*1.5,t*0.4))*0.5+0.5;
            float n2=snoise(vec3(uv*3.0+50.,t*0.3+10.))*0.5+0.5;
            float n3=snoise(vec3(uv*5.0+100.,t*0.2+20.))*0.5+0.5;
            float n4=snoise(vec3(uv*0.8+200.,t*0.5+30.))*0.5+0.5;

            // Warped coordinates for more organic flow
            vec2 warp=vec2(
              snoise(vec3(uv*2.0,t*0.25)),
              snoise(vec3(uv*2.0+300.,t*0.25))
            )*0.3*u_intensity;
            float nWarped=snoise(vec3((uv+warp)*2.0,t*0.2))*0.5+0.5;

            // Mouse interaction - creates a bright glow that follows cursor
            float mouseDist=length(uv-u_mouse);
            float mouseGlow=exp(-mouseDist*mouseDist*8.0)*0.4*u_intensity;
            float mouseRipple=sin(mouseDist*20.0-t*3.0)*exp(-mouseDist*4.0)*0.05*u_intensity;

            // Blend colors with dramatic noise patterns
            float blend1=smoothstep(0.0,1.0,nWarped+uv.y*0.3);
            float blend2=smoothstep(0.1,0.9,n2*n3+uv.x*0.2);
            float blend3=n1*n4;

            vec3 color=mix(u_color1,u_color2,blend1);
            color=mix(color,u_color3,blend2*0.6);

            // Add luminous swirls
            float swirl=snoise(vec3(uv*4.0+warp*2.0,t*0.35))*0.5+0.5;
            swirl=pow(swirl,3.0)*u_intensity;
            color+=vec3(0.15,0.05,0.3)*swirl;

            // Hot spots - bright concentrated areas that drift
            float hotspot1=exp(-pow(length(uv-vec2(0.3+sin(t*0.2)*0.2,0.6+cos(t*0.15)*0.2)),2.0)*10.0);
            float hotspot2=exp(-pow(length(uv-vec2(0.7+cos(t*0.18)*0.15,0.4+sin(t*0.22)*0.15)),2.0)*12.0);
            color+=vec3(0.2,0.05,0.35)*hotspot1*0.5*u_intensity;
            color+=vec3(0.05,0.1,0.3)*hotspot2*0.4*u_intensity;

            // Mouse glow
            vec3 glowColor=mix(vec3(0.4,0.2,0.8),vec3(0.2,0.3,1.0),n1);
            color+=glowColor*(mouseGlow+mouseRipple);

            // Bright edge highlights along noise ridges
            float ridge=abs(snoise(vec3(uv*6.0+warp,t*0.3)));
            ridge=pow(1.0-ridge,8.0)*0.15*u_intensity;
            color+=vec3(0.5,0.3,0.9)*ridge;

            // Subtle film grain
            float grain=(snoise(vec3(uv*400.0,t*2.0))*0.5+0.5)*0.04-0.02;
            color+=grain;

            // Vignette
            float vig=1.0-smoothstep(0.3,1.4,length((uv-0.5)*vec2(1.8,2.0)));
            color*=0.4+vig*0.6;

            // Ensure colors stay vibrant but not clipped
            color=clamp(color,0.0,1.0);

            gl_FragColor=vec4(color,1.0);
          }
        `}
        depthWrite={false}
      />
    </mesh>
  )
}

/* ─── Floating Glass Orb (Landing Only) ─── */

function GlassOrb() {
  const meshRef = useRef<THREE.Mesh>(null)
  const location = useLocation()
  const [visible, setVisible] = useState(location.pathname === '/')

  useEffect(() => {
    setVisible(location.pathname === '/')
  }, [location.pathname])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
  })

  if (!visible) return null

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} position={[2.2, 0.3, 0]} scale={0.9}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshTransmissionMaterial
          transmission={0.95}
          thickness={0.5}
          roughness={0.05}
          chromaticAberration={0.8}
          anisotropicBlur={0.3}
          distortion={0.6}
          distortionScale={0.4}
          temporalDistortion={0.3}
          ior={1.25}
          color="#8B5CF6"
          backside
          resolution={512}
          samples={6}
        />
      </mesh>
    </Float>
  )
}

/* ─── Second Glass Orb ─── */

function GlassOrb2() {
  const meshRef = useRef<THREE.Mesh>(null)
  const location = useLocation()
  const [visible, setVisible] = useState(location.pathname === '/')

  useEffect(() => {
    setVisible(location.pathname === '/')
  }, [location.pathname])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = -state.clock.elapsedTime * 0.1
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.15) * 0.15
    }
  })

  if (!visible) return null

  return (
    <Float speed={0.8} rotationIntensity={0.3} floatIntensity={1.2} floatingRange={[-0.3, 0.3]}>
      <mesh ref={meshRef} position={[-2.5, -0.8, -0.5]} scale={0.55}>
        <torusKnotGeometry args={[0.8, 0.3, 100, 16]} />
        <MeshTransmissionMaterial
          transmission={0.9}
          thickness={0.3}
          roughness={0.1}
          chromaticAberration={1.2}
          anisotropicBlur={0.2}
          distortion={0.4}
          distortionScale={0.3}
          temporalDistortion={0.2}
          ior={1.5}
          color="#6366F1"
          backside
          resolution={256}
          samples={4}
        />
      </mesh>
    </Float>
  )
}

/* ─── Floating Particles ─── */

function FloatingParticles() {
  const ref = useRef<THREE.Points>(null)
  const count = 200

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const sz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2
      sz[i] = Math.random() * 2 + 0.5
    }
    return [pos, sz]
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const positions = ref.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime * 0.3 + i) * 0.001
      positions[i * 3] += Math.cos(state.clock.elapsedTime * 0.2 + i * 0.5) * 0.0005
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={sizes} count={count} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#8B5CF6"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ─── Post Processing ─── */

function PostFX() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <EffectComposer>
      <Bloom
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        intensity={isLanding ? 1.5 : 0.8}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.1} darkness={isLanding ? 0.8 : 0.5} />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new THREE.Vector2(isLanding ? 0.003 : 0.001, isLanding ? 0.003 : 0.001)}
        radialModulation={false}
        modulationOffset={0}
      />
    </EffectComposer>
  )
}

/* ─── Scene Manager (orchestrates everything) ─── */

export default function SceneManager() {
  return (
    <>
      <AnimatedBackground />
      <Environment preset="night" />
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#8B5CF6" />
      <pointLight position={[-5, -3, 3]} intensity={0.3} color="#6366F1" />
      <Stars radius={50} depth={50} count={1000} factor={3} saturation={0.5} fade speed={0.5} />
      <FloatingParticles />
      <GlassOrb />
      <GlassOrb2 />
      <PostFX />
    </>
  )
}
