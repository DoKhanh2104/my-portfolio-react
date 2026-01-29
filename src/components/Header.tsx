const Header = () => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    // { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]
  return (
    <div className='fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-auto'>
      <nav
        className='flex items-center justify-between gap-6 px-3 py-2 md:px-6 md:py-3
        bg-black/20 backdrop-blur-md border border-white/10 
        rounded-full shadow-lg shadow-cyan-500/10'
      >
        <a className='text-lg font-bold text-primary' href='#hero'>
          <span className='text-accent font-semibold'>Devi</span> The Dev
        </a>
        <ul className='hidden md:flex items-center gap-6'>
          {navLinks.map(link => (
            <li key={link.name}>
              <a
                href={link.href}
                className='text-sm font-medium text-gray-300 hover:text-white hover:text-shadow-glow transition-all duration-300'
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <button></button>
      </nav>
    </div>
  )
}

export default Header
