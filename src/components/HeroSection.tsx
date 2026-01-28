import TechCube from './TechCube'
import AnimatedText from './AnimatedText'
import { FaGithub, FaFacebook, FaLinkedin } from 'react-icons/fa'

const HeroSection = () => {
  return (
    <section
      id='hero'
      className='min-h-screen flex justify-center items-center p-5 relative overflow-hidden bg-main'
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
        <div className='absolute top-20 left-20 w-80 h-80 bg-element-blue rounded-full blur-3xl animate-pulse'></div>
        <div
          className='absolute bottom-20 right-20 w-96 h-96 bg-element-cyan rounded-full blur-3xl animate-pulse'
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className='absolute top-1/3 right-1/4 w-64 h-64 bg-element-rose rounded-full blur-3xl animate-pulse'
          style={{ animationDelay: '4s' }}
        ></div>
      </div>

      {/* Container */}
      <div className='w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center z-10'>
        {/* Left Content */}
        <div className='hero-content'>
          <div className='space-y-4'>
            <div className='flex items-center gap-3'>
              <p className='text-lg text-accent font-medium tracking-wide'>
                FULL STACK DEVELOPER
              </p>
            </div>
            <h1 className='hero-title text-primary'>
              Hi, I'm <br />
              <AnimatedText />
            </h1>
            <p className='text-primary hero-description'>
              I craft exceptional digital experiences with modern technologies,
              clean code, and innovative solutions.
            </p>
          </div>

          <div className='flex flex-col gap-4 pt-2'>
            <div className='flex gap-4'>
              <a
                target='_blank'
                href='https://github.com/DoKhanh2104'
                className='group px-6 py-3 rounded-xl btn-primary font-medium hover:scale-105 transition-all duration-300 shadow-lg'
              >
                View Projects
              </a>
              <a
                href='mailto:dokhanhh12.2@gmail.com'
                className='px-6 py-3 rounded-xl btn-primary font-medium hover:scale-105 transition-all duration-300 backdrop-blur-sm'
              >
                Contact Me
              </a>
            </div>

            {/* Social Icons */}
            <div className='flex gap-4 items-center'>
              <span className='text-sm text-primary'>Follow me:</span>
              <div className='social-links'>
                <a
                  href='https://github.com/DoKhanh2104'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='social-link text-accent'
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href='https://www.linkedin.com/in/kh%C3%A1nh-%C4%91%E1%BB%97-a27439385/?trk=opento_sprofile_goalscard'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='social-link text-accent'
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href='https://www.facebook.com/ohungquockhanh'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='social-link text-accent'
                >
                  <FaFacebook size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className='tech-cube-container octagon-clip'>
          <div className='absolute inset-0 gradient-hexagon backdrop-blur-sm border border-cyan'>
            <div className='absolute inset-0 gradient-overlay'></div>
          </div>

          {/* Glow effects */}
          <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] glow-blue blur-[60px] rounded-full animate-pulse -z-10'></div>
          <div
            className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] glow-cyan blur-[40px] rounded-full animate-pulse -z-10'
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
