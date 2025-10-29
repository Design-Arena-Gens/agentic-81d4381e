'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars, Box, Torus } from '@react-three/drei'
import { useRef } from 'react'

function AnimatedSphere() {
  const meshRef = useRef()

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 100, 100]} scale={2.5} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#667eea"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  )
}

function FloatingBox({ position }) {
  const meshRef = useRef()

  useFrame((state) => {
    meshRef.current.rotation.x += 0.01
    meshRef.current.rotation.y += 0.01
    meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() + position[0]) * 0.5
  })

  return (
    <Box ref={meshRef} args={[0.5, 0.5, 0.5]} position={position}>
      <meshStandardMaterial color="#764ba2" wireframe />
    </Box>
  )
}

function FloatingTorus({ position }) {
  const meshRef = useRef()

  useFrame((state) => {
    meshRef.current.rotation.x += 0.02
    meshRef.current.rotation.z += 0.01
    meshRef.current.position.y = position[1] + Math.cos(state.clock.getElapsedTime() + position[0]) * 0.3
  })

  return (
    <Torus ref={meshRef} args={[0.4, 0.15, 16, 32]} position={position}>
      <meshStandardMaterial color="#f093fb" wireframe />
    </Torus>
  )
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 75 }}
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#764ba2" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} color="#667eea" />

      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      <AnimatedSphere />

      <FloatingBox position={[-4, 1, -2]} />
      <FloatingBox position={[4, -1, -3]} />
      <FloatingBox position={[-3, -2, 1]} />

      <FloatingTorus position={[3, 2, -1]} />
      <FloatingTorus position={[-4, -1, 2]} />
      <FloatingTorus position={[2, -2, -2]} />

      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={5}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  )
}
