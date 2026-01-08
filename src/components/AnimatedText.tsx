import { motion } from 'framer-motion'

const AnimatedText = () => {
  const text = 'Devi The Dev'
  const letters = text.split('')

  // Sparkles
  const sparkles = Array.from({ length: 6 })

  return (
    <div className='relative inline-block'>
      {/* Sparkles */}
      <div className='absolute inset-0 pointer-events-none'>
        {sparkles.map((_, i) => (
          <motion.div
            key={i}
            className='absolute w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50'
            style={{
              left: '50%',
              top: '50%',
            }}
            animate={{
              x: Math.random() * 150 - 75,
              y: Math.random() * 100 - 50,
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Animated text */}
      <motion.span className='relative font-bold z-10 text-cyan-400'>
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            className='inline-block'
            initial={{ opacity: 0, y: 30, rotateX: -90 }}
            animate={{
              opacity: 1,
              y: [0, -8, 0],
              rotateX: 0,
              rotateZ: [0, 3, -3, 0],
            }}
            transition={{
              delay: index * 0.05,
              y: {
                repeat: Infinity,
                delay: index * 0.1 + 1,
                duration: 2,
                ease: 'easeInOut',
              },
              rotateZ: {
                repeat: Infinity,
                delay: index * 0.1 + 1.5,
                duration: 3,
                ease: 'easeInOut',
              },
            }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        ))}
      </motion.span>
    </div>
  )
}

export default AnimatedText
