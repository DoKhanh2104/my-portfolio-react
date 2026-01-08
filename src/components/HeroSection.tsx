import React from 'react'
import TechCube from './TechCube'
import AnimatedText from './AnimatedText'
import { colors } from '../constants/colors'
import { FaGithub, FaFacebook, FaLinkedin } from 'react-icons/fa'

const HeroSection = () => {
  return (
    <section
      className={`min-h-screen flex justify-center items-center p-5 relative overflow-hidden ${colors.background.main}`}
    >
      {/* Modern grid pattern */}
      <div className='absolute inset-0 opacity-20'>
        <div
          className='absolute inset-0'
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0)`,
            backgroundSize: '50px 50px',
          }}
        ></div>
      </div>

      {/* Animated background elements */}
      <div className='absolute inset-0'>
        <div
          className={`absolute top-20 left-20 w-80 h-80 ${colors.background.elements.blue} rounded-full blur-3xl animate-pulse`}
        ></div>
        <div
          className={`absolute bottom-20 right-20 w-96 h-96 ${colors.background.elements.cyan} rounded-full blur-3xl animate-pulse`}
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className={`absolute top-1/3 right-1/4 w-64 h-64 ${colors.background.elements.rose} rounded-full blur-3xl animate-pulse`}
          style={{ animationDelay: '4s' }}
        ></div>
      </div>

      {/* Container */}
      <div className='w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center z-10'>
        {/* Left Content */}
        <div className='space-y-8'>
          <div className='space-y-4'>
            <div className='flex items-center gap-3'>
              <p
                className={`text-lg ${colors.text.accent} font-medium tracking-wide`}
              >
                FULL STACK DEVELOPER
              </p>
            </div>
            <h1
              className={`text-6xl md:text-7xl font-bold leading-tight ${colors.text.primary}`}
            >
              Hi, I'm <br />
              <AnimatedText />
            </h1>
            <p
              className={`${colors.text.primary} text-lg max-w-md leading-relaxed`}
            >
              I craft exceptional digital experiences with modern technologies,
              clean code, and innovative solutions.
            </p>
          </div>

          <div className='flex flex-col gap-4 pt-2'>
            <div className='flex gap-4'>
              <a
                href='#projects'
                className={`group px-6 py-3 rounded-xl ${colors.buttons.primary} font-medium hover:scale-105 transition-all duration-300 shadow-lg `}
              >
                View Projects
              </a>
              <a
                href='mailto:dokhanhh12.2@gmail.com'
                className={`px-6 py-3 rounded-xl ${colors.buttons.primary} font-medium hover:scale-105 transition-all duration-300 backdrop-blur-sm`}
              >
                Contact Me
              </a>
            </div>

            {/* Social Icons */}
            <div className='flex gap-4 items-center'>
              <span className={`text-sm ${colors.text.primary}`}>
                Follow me:
              </span>
              <div className='flex gap-3'>
                <a
                  href='https://github.com/DoKhanh2104'
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`p-2 rounded-lg ${colors.text.accent} hover:bg-cyan-500/10 transition-colors`}
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href='https://www.linkedin.com/in/kh%C3%A1nh-%C4%91%E1%BB%97-a27439385/?trk=opento_sprofile_goalscard'
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`p-2 rounded-lg ${colors.text.accent} hover:bg-cyan-500/10 transition-colors`}
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href='https://www.facebook.com/ohungquockhanh'
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`p-2 rounded-lg ${colors.text.accent} hover:bg-cyan-500/10 transition-colors`}
                >
                  <FaFacebook size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className='relative mx-auto md:w-[450px] md:h-[450px] w-full [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] overflow-hidden'>
          <div
            className={`absolute inset-0 bg-gradient-to-br ${colors.gradients.hexagon} backdrop-blur-sm border ${colors.borders.cyan}`}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${colors.gradients.overlay}`}
            ></div>
          </div>

          {/* Glow effects */}
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] ${colors.glow.blue} blur-[60px] rounded-full animate-pulse -z-10`}
          ></div>
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] ${colors.glow.cyan} blur-[40px] rounded-full animate-pulse -z-10`}
            style={{ animationDelay: '1s' }}
          ></div>

          {/* Component 3D */}
          <div className='relative z-10 h-full flex items-center justify-center'>
            <TechCube />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
