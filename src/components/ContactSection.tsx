import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import { useState } from 'react'
import emailjs from '@emailjs/browser'

const ContactSection = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  console.log('Service ID:', import.meta.env.VITE_EMAILJS_SERVICE_ID)
  console.log('Template ID:', import.meta.env.VITE_EMAILJS_TEMPLATE_ID)
  console.log('Public Key:', import.meta.env.VITE_EMAILJS_PUBLIC_KEY)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.currentTarget,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      setMessage('Message sent successfully!')
      ;(e.target as HTMLFormElement).reset()
    } catch (error) {
      setMessage('Failed to send message. Please try again.')
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <div
      id='contact'
      className='flex flex-col min-h-screen justify-center items-center p-5 relative overflow-hidden bg-main'
    >
      <div className='w-full max-w-6xl z-10'>
        <h1 className='text-4xl text-center text-primary mb-6 font-semibold mt-12 pt-5'>
          Con<span className='text-accent'>tact</span>
        </h1>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 items-start'>
          {/* Card left - Contact Information */}
          <div className='flex flex-col p-8 text-primary space-y-6 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg shadow-cyan-500/10'>
            <h2 className='text-2xl font-semibold mb-4'>Contact Information</h2>

            {/* Email */}
            <div className='flex items-center gap-4'>
              <div className='p-3 bg-cyan-500/20 rounded-lg'>
                <FaEnvelope className='text-accent text-xl' />
              </div>
              <div className='flex flex-col'>
                <label className='text-sm text-secondary font-medium'>
                  Email
                </label>
                <p className='text-primary'>dokhanhh12.2@gmail.com</p>
              </div>
            </div>

            {/* Github */}
            <div className='flex items-center gap-4'>
              <div className='p-3 bg-cyan-500/20 rounded-lg'>
                <FaGithub className='text-accent text-xl' />
              </div>
              <div className='flex flex-col'>
                <label className='text-sm text-secondary font-medium'>
                  GitHub
                </label>
                <p className='text-primary'>github.com/dhqkhanh</p>
              </div>
            </div>

            {/* LinkedIn */}
            <div className='flex items-center gap-4'>
              <div className='p-3 bg-cyan-500/20 rounded-lg'>
                <FaLinkedin className='text-accent text-xl' />
              </div>
              <div className='flex flex-col'>
                <label className='text-sm text-secondary font-medium'>
                  LinkedIn
                </label>
                <p className='text-primary'>
                  linkedin.com/in/khánh-đỗ-a27439385
                </p>
              </div>
            </div>
          </div>

          {/* Card right - Contact Form */}
          <div className='flex flex-col p-8 text-primary space-y-6 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg shadow-cyan-500/10'>
            <h2 className='text-2xl font-semibold mb-4'>Send me a Message</h2>

            <form className='space-y-4' onSubmit={handleSubmit}>
              {/* Name */}
              <div>
                <label className='block text-sm font-medium text-secondary mb-2'>
                  Name
                </label>
                <input
                  type='text'
                  name='from_name'
                  required
                  className='w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-primary placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all duration-300'
                  placeholder='Your name'
                />
              </div>

              {/* Email */}
              <div>
                <label className='block text-sm font-medium text-secondary mb-2'>
                  Email
                </label>
                <input
                  type='email'
                  name='from_email'
                  required
                  className='w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-primary placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all duration-300'
                  placeholder='your.email@example.com'
                />
              </div>

              {/* Subject */}
              <div>
                <label className='block text-sm font-medium text-secondary mb-2'>
                  Subject
                </label>
                <input
                  type='text'
                  name='subject'
                  required
                  className='w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-primary placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all duration-300'
                  placeholder='Subject of your message'
                />
              </div>

              {/* Message */}
              <div>
                <label className='block text-sm font-medium text-secondary mb-2'>
                  Message
                </label>
                <textarea
                  rows={4}
                  name='message'
                  required
                  className='w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-primary placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all duration-300 resize-none'
                  placeholder='Your message here...'
                ></textarea>
              </div>

              {/* Status Message */}
              {message && (
                <div
                  className={`text-center p-3 rounded-lg ${message.includes('successfully') ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}
                >
                  {message}
                </div>
              )}

              {/* Submit Button */}
              <button
                type='submit'
                disabled={isLoading}
                className={`w-full px-6 py-2 rounded-lg font-medium transition-all duration-300 mt-6 ${
                  isLoading
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'btn-primary hover:scale-105'
                }`}
              >
                {isLoading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactSection
