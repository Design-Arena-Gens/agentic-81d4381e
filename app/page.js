'use client'

import dynamic from 'next/dynamic'

const Scene3D = dynamic(() => import('./components/Scene3D'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      fontSize: '1.5rem'
    }}>
      Loading 3D Experience...
    </div>
  )
})

export default function Home() {
  return (
    <main style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none'
      }}>
        <div style={{
          position: 'absolute',
          top: '50px',
          left: '50px',
          color: 'white',
          fontFamily: 'Arial, sans-serif',
          pointerEvents: 'auto'
        }}>
          <h1 style={{ fontSize: '3rem', margin: 0, textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            John Doe
          </h1>
          <p style={{ fontSize: '1.5rem', margin: '10px 0', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            Creative Developer & 3D Artist
          </p>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '50px',
          right: '50px',
          display: 'flex',
          gap: '20px',
          pointerEvents: 'auto'
        }}>
          <NavButton href="#about">About</NavButton>
          <NavButton href="#projects">Projects</NavButton>
          <NavButton href="#contact">Contact</NavButton>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '50px',
          left: '50px',
          color: 'white',
          fontFamily: 'Arial, sans-serif',
          fontSize: '0.9rem',
          textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
        }}>
          <p style={{ margin: 0 }}>Scroll to explore</p>
        </div>
      </div>

      <Scene3D />
    </main>
  )
}

function NavButton({ href, children }) {
  return (
    <a
      href={href}
      style={{
        color: 'white',
        textDecoration: 'none',
        padding: '12px 24px',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '8px',
        fontSize: '1rem',
        fontFamily: 'Arial, sans-serif',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'inline-block',
        textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
      }}
      onMouseEnter={(e) => {
        e.target.style.background = 'rgba(255, 255, 255, 0.2)'
        e.target.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.target.style.background = 'rgba(255, 255, 255, 0.1)'
        e.target.style.transform = 'translateY(0)'
      }}
    >
      {children}
    </a>
  )
}
