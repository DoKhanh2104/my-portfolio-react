import Avatar from '../assets/avatar.jpg'
const AboutSection = () => {
  return (
    <section
      id='about'
      className='flex flex-col min-h-screen justify-center items-center p-5 relative overflow-hidden bg-main'
    >
      <h1 className='text-center text-4xl font-semibold text-white my-7 pt-7'>
        About <span className='text-accent'>me</span>
      </h1>
      <div className='w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-20 items-center z-10'>
        {/* Left: Image */}
        <div className='max-w-[600px] max-h-[500px] object-scale-down rounded-2xl overflow-hidden bg-black/20 backdrop-blur-md border border-white/10 shadow-lg shadow-cyan-500/10'>
          <img src={Avatar} alt='' />
        </div>

        {/* Right: Content about me */}
        <div className='flex flex-col justify-center bg-element-cyan max-w-[600px] min-h-[500px] overflow-hidden rounded-2xl p-8 text-primary space-y-6 bg-black/20 backdrop-blur-md border border-white/10 shadow-lg shadow-cyan-500/10'>
          <p className='text-justify leading-7 tracking-tight'>
            I fell in love with programming and haven't looked back since.
            Fluent in foundational languages like Java and Javascript, my
            primary focus is building innovative web technologies and products.
            Whenever possible, I channel my passion for product development into
            robust solutions using Spring Boot and Node.js.
          </p>

          {/* Info */}
          <div className='flex justify-between items-start'>
            <div className='flex flex-col space-y-4'>
              {/* Fullname */}
              <div>
                <label className='block text-gray-400 text-sm font-medium mb-1'>
                  Full name
                </label>
                <p>Do Hung Quoc Khanh</p>
              </div>

              <div>
                <label className='block text-gray-400 text-sm font-medium mb-1'>
                  Location
                </label>
                <p>VietNam</p>
              </div>
            </div>

            <div className='flex flex-col space-y-4'>
              <div>
                <label className='block text-gray-400 text-sm font-medium mb-1'>
                  Email
                </label>
                <p>dokhanhh12.2@gmail.com</p>
              </div>
              <div>
                <label className='block text-gray-400 text-sm font-medium mb-1'>
                  Availability
                </label>
                <p className='text-green-300'>Open to opportunities</p>
              </div>
            </div>
          </div>

          {/* Button Download Resume */}
          <div className='flex mt-4'>
            <a
              href='/DO HUNG QUOC KHANH.pdf'
              download='DoHungQuocKhanh.pdf'
              className='px-4 py-2 rounded-lg btn-primary font-medium hover:scale-105 transition-all duration-300 w-fit'
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
