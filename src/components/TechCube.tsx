import { useRef, useEffect, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { Mesh } from 'three'
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiDocker,
  SiSpring,
  SiGit,
} from 'react-icons/si'

// Particle system component
function ParticleSystem() {
  const pointsRef = useRef<Mesh>(null)
  const [particleCount] = useState(500)

  // Create particle positions using useMemo to avoid Math.random() in render
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    const col = new Float32Array(particleCount * 3)

    // Use deterministic random function
    const seed = 12345
    const random = (index: number) => {
      const x = Math.sin(seed + index) * 10000
      return x - Math.floor(x)
    }

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (random(i) - 0.5) * 10
      pos[i * 3 + 1] = (random(i + 1000) - 0.5) * 10
      pos[i * 3 + 2] = (random(i + 2000) - 0.5) * 10

      // Purple/pink colors
      col[i * 3] = 0.6 + random(i + 3000) * 0.4
      col[i * 3 + 1] = 0.2 + random(i + 4000) * 0.3
      col[i * 3 + 2] = 0.8 + random(i + 5000) * 0.2
    }

    return { positions: pos, colors: col }
  }, [particleCount])

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.001
      pointsRef.current.rotation.x += 0.0005
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach='attributes-position' args={[positions, 3]} />
        <bufferAttribute attach='attributes-color' args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.6} />
    </points>
  )
}

// Tech icon component
interface TechIconProps {
  position: [number, number, number]
  icon: React.ReactNode
  delay?: number
}

function TechIcon({ position, icon, delay = 0 }: TechIconProps) {
  const groupRef = useRef<Mesh>(null)
  const initialY = position[1]

  useFrame(state => {
    if (groupRef.current) {
      groupRef.current.position.y =
        initialY + Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.2
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <group ref={groupRef} position={position}>
      <Html center className='pointer-events-none'>
        <div className='text-4xl'>{icon}</div>
      </Html>
    </group>
  )
}

const TechCube = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const technologies = [
    {
      icon: <SiReact color='#61DAFB' />,
      position: [1.5, 0.8, 0] as [number, number, number],
    },
    {
      icon: <SiJavascript color='#F7DF1E' />,
      position: [-1.5, 0.8, 0] as [number, number, number],
    },
    {
      icon: <SiTailwindcss color='#06B6D4' />,
      position: [0, 1.5, 0.8] as [number, number, number],
    },
    {
      icon: <SiNextdotjs color='#ffffff' />,
      position: [0, -1.5, 0.8] as [number, number, number],
    },
    {
      icon: <SiTypescript color='#3178C6' />,
      position: [0.8, 0, 1.5] as [number, number, number],
    },
    {
      icon: <SiNodedotjs color='#339933' />,
      position: [-0.8, 0, -1.5] as [number, number, number],
    },
    {
      icon: <SiDocker color='#2496ED' />,
      position: [1.5, -0.8, 0.8] as [number, number, number],
    },
    {
      icon: <span style={{ color: '#ED8B00', fontSize: '1em' }}>☕</span>,
      position: [-1.5, -0.8, -0.8] as [number, number, number],
    },
    {
      icon: <SiSpring color='#6DB33F' />,
      position: [0.8, 1.5, -0.8] as [number, number, number],
    },
    {
      icon: <SiGit color='#F05032' />,
      position: [-0.8, -1.5, 0.8] as [number, number, number],
    },
  ]

  return (
    <div className='h-full w-full bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 flex flex-col justify-center items-center relative'>
      {/* Loading state */}
      {isLoading && (
        <div className='absolute inset-0 flex items-center justify-center z-20'>
          <div className='text-center text-white'>
            <div className='mb-4 text-3xl'>🚀</div>
            <div className='text-sm'>Loading 3D Experience</div>
          </div>
        </div>
      )}

      {/* 3D Canvas */}
      <div className='w-full h-full'>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
        >
          {!isLoading && (
            <>
              {/* Lighting */}
              <ambientLight intensity={0.4} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <pointLight
                position={[-10, -10, -10]}
                intensity={0.5}
                color='#a855f7'
              />

              {/* Components */}
              <ParticleSystem />

              {/* Tech Icons */}
              {technologies.map((tech, index) => (
                <TechIcon
                  key={index}
                  position={tech.position}
                  icon={tech.icon}
                  delay={index * 0.5}
                />
              ))}

              {/* Controls */}
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </>
          )}
        </Canvas>
      </div>

      {/* Interaction hint */}
      <div className='absolute bottom-4 text-center text-gray-400 text-sm z-10'>
        Move your cursor to interact
      </div>
    </div>
  )
}

export default TechCube
