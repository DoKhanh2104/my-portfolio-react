import React, { useEffect, useRef } from 'react'

const Cursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null)
  const circleRef = useRef<HTMLDivElement>(null)

  const mouse = useRef({ x: 0, y: 0 })
  const circle = useRef({ x: 0, y: 0 })

  const speed = 0.15

  useEffect(() => {
    const manageMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }

      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top = `${e.clientY}px`
      }
    }

    let rafId: number

    const animate = () => {
      circle.current.x += (mouse.current.x - circle.current.x) * speed
      circle.current.y += (mouse.current.y - circle.current.y) * speed

      if (circleRef.current) {
        circleRef.current.style.left = `${circle.current.x}px`
        circleRef.current.style.top = `${circle.current.y}px`
      }

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', manageMouseMove)

    animate()

    return () => {
      window.removeEventListener('mousemove', manageMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className='hidden md:block pointer-events-none fixed top-0 left-0 z-[9999]'>
      {/* Dot: Chấm nhỏ */}
      <div
        ref={dotRef}
        className='fixed top-0 left-0 w-3 h-3 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,255,255,0.8)]'
        style={{ left: '-20px', top: '-20px' }}
      />

      {/* Circle: Vòng tròn đi theo */}
      <div
        ref={circleRef}
        className='fixed top-0 left-0 w-10 h-10 border border-white/40 bg-white/40 rounded-full -translate-x-1/2 -translate-y-1/2'
        style={{ left: '-20px', top: '-20px' }}
      />
    </div>
  )
}

export default Cursor
