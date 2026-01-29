import { FaGithub } from 'react-icons/fa'

interface Project {
  image: string
  title: string
  desc: string
  githubUrl?: string
}
const ProjectCard: React.FC<Project> = ({ image, title, desc, githubUrl }) => {
  return (
    <div className='flex flex-col border rounded-2xl text-primary overflow-hidden bg-black/20 backdrop-blur-md border-white/10 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:scale-105 transition-all duration-300 '>
      <div>
        <img src={image} alt='image project' className='w-full' />
      </div>
      <div className='p-4'>
        <h1 className='text-xl font-semibold'>{title}</h1>
        <p className='py-3 min-h-[150px]'>{desc}</p>
        <div className='my-2'>
          <a
            href={githubUrl || '#'}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-primary font-medium hover:scale-105 transition-all duration-300 w-fit'
          >
            <FaGithub size={16} />
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
