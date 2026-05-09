import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Motion values bypass React renders for zero-latency tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Layer 1: Center dot (tracks instantly)
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 50, mass: 0.1 })
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 50, mass: 0.1 })

  // Layer 2: Main dense glow (tracks tightly)
  const midX = useSpring(mouseX, { stiffness: 400, damping: 30, mass: 0.2 })
  const midY = useSpring(mouseY, { stiffness: 400, damping: 30, mass: 0.2 })

  // Layer 3 & 4: Soft ambient auras (gentle smooth trailing delay)
  const outerX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.5 })
  const outerY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.5 })

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) {
      return
    }

    const manageMouseMove = (e) => {
      if (!isVisible) setIsVisible(true)
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const manageMouseOver = (e) => {
      const target = e.target
      const isClickable = 
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('.magnetic') ||
        window.getComputedStyle(target).cursor === 'pointer'

      setIsHovering(isClickable)
    }

    const manageMouseLeave = () => setIsVisible(false)
    const manageMouseEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', manageMouseMove)
    window.addEventListener('mouseover', manageMouseOver)
    document.addEventListener('mouseleave', manageMouseLeave)
    document.addEventListener('mouseenter', manageMouseEnter)

    return () => {
      window.removeEventListener('mousemove', manageMouseMove)
      window.removeEventListener('mouseover', manageMouseOver)
      document.removeEventListener('mouseleave', manageMouseLeave)
      document.removeEventListener('mouseenter', manageMouseEnter)
    }
  }, [isVisible, mouseX, mouseY])

  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) {
    return null
  }

  return (
    <>
      {/* Layer 4: Deep Ambient Aura (Floating/Breathing effect) */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9996] filter blur-[24px]"
        style={{
          x: outerX,
          y: outerY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        initial={{ opacity: 0 }}
        animate={{
          width: isHovering ? 100 : 70,
          height: isHovering ? 100 : 70,
          backgroundColor: isHovering ? 'rgba(255, 210, 125, 0.25)' : 'rgba(245, 176, 65, 0.18)',
          scale: [1, 1.08, 1],
          opacity: isVisible ? 1 : 0
        }}
        transition={{
          scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 0.3 },
          width: { duration: 0.3 },
          height: { duration: 0.3 },
          backgroundColor: { duration: 0.3 }
        }}
      />

      {/* Layer 3: Secondary Soft Glow */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9997] filter blur-[12px]"
        style={{
          x: outerX,
          y: outerY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: '#FFD27D',
          opacity: isHovering ? 0.6 : 0.4
        }}
        animate={{
          width: isHovering ? 50 : 32,
          height: isHovering ? 50 : 32,
          opacity: isVisible ? (isHovering ? 0.6 : 0.4) : 0
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Layer 2: Main Dense Energy Glow */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] filter blur-[4px]"
        style={{
          x: midX,
          y: midY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: '#F5B041',
        }}
        animate={{
          width: isHovering ? 20 : 14,
          height: isHovering ? 20 : 14,
          opacity: isVisible ? 0.8 : 0
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Layer 1: Center Sharp Point */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] bg-white shadow-[0_0_4px_rgba(255,255,255,0.8)]"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 4 : 6,
          height: isHovering ? 4 : 6,
          opacity: isVisible ? 1 : 0
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  )
}
