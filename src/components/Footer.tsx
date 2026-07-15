import { FaGithub, FaLinkedin, FaFacebook, FaHeart } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-main border-t border-white/10'>
      <div className='max-w-6xl mx-auto px-5 py-8'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
          {/* Left - Brand */}
          <div className='text-center md:text-left'>
            <h3 className='text-xl font-bold text-primary mb-2'>
              <span className='text-accent'>Devi</span> The Dev
            </h3>
            <p className='text-secondary text-sm'>
              Full Stack Developer passionate about creating amazing digital
              experiences
            </p>
          </div>

          {/* Center - Social Links */}
          <div className='flex gap-4'>
            <a
              href='https://github.com/dhqkhanh'
              target='_blank'
              rel='noopener noreferrer'
              className='p-3 bg-black/20 backdrop-blur-md border border-white/10 rounded-lg text-accent hover:bg-cyan-500/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110'
            >
              <FaGithub size={20} />
            </a>
            <a
              href='https://www.linkedin.com/in/kh%C3%A1nh-%C4%91%E1%BB%97-a27439385/'
              target='_blank'
              rel='noopener noreferrer'
              className='p-3 bg-black/20 backdrop-blur-md border border-white/10 rounded-lg text-accent hover:bg-cyan-500/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110'
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href='https://www.facebook.com/ohungquockhanh'
              target='_blank'
              rel='noopener noreferrer'
              className='p-3 bg-black/20 backdrop-blur-md border border-white/10 rounded-lg text-accent hover:bg-cyan-500/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110'
            >
              <FaFacebook size={20} />
            </a>
          </div>

          {/* Right - Copyright */}
          <div className='text-center md:text-right'>
            <p className='text-secondary text-sm flex items-center gap-1'>
              Made with <FaHeart className='text-rose-500 text-xs' /> by Do Hung
              Quoc Khanh
            </p>
            <p className='text-secondary text-xs mt-1'>
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </div>

        {/* Bottom divider */}
        <div className='mt-8 pt-6 border-t border-white/5'>
          <p className='text-center text-secondary text-xs'>
            Built with React, TypeScript, Tailwind CSS & Three.js
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
