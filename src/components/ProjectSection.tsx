import ProjectCard from './ProjectCard'
import SpringMVC from '../assets/spring-mvc.png'
import SpringRest from '../assets/spring-rest.png'
import NodeJS from '../assets/nodejs.png'

const myProjects = [
  {
    image: SpringRest,
    title: 'Java Spring REST + React',
    desc: 'Full-stack e-commerce platform with React, Spring Boot, MySQL, JWT Auth, Stripe Payment & Docker deployment',
    githubUrl: 'https://github.com/DoKhanh2104/eazystore-fullstack',
  },
  {
    image: SpringMVC,
    title: 'Java Spring MVC',
    desc: 'A modern, full-featured laptop e-commerce platform built with Spring Boot, featuring comprehensive product management, secure user authentication, and intuitive shopping experience.',
    githubUrl: 'https://github.com/DoKhanh2104/laptop-shop-spring-mvc',
  },

  {
    image: NodeJS,
    title: 'NodeJS + React',
    desc: 'Modern task management application built with MERN stack featuring intuitive UI, real-time updates, task filtering, pagination, and responsive design with Tailwind CSS and Radix UI components.',
    githubUrl: 'https://github.com/DoKhanh2104/eazystore-fullstack',
  },
]

const ProjectSection = () => {
  return (
    <section
      id='projects'
      className='flex flex-col min-h-screen items-center p-5 relative overflow-hidden bg-main'
    >
      <div className='text-center mt-12 py-7'>
        <h1 className='text-primary text-4xl font-semibold'>
          My Recent <span className='text-accent'>Works</span>
        </h1>
        <p className='text-base text-primary pt-2'>
          Here are a few projects I've worked on recently.
        </p>
      </div>
      <div className='w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 items-center z-10 '>
        {myProjects.map((item, index) => (
          <ProjectCard
            key={index}
            image={item.image}
            title={item.title}
            desc={item.desc}
            githubUrl={item.githubUrl}
          />
        ))}
      </div>
    </section>
  )
}

export default ProjectSection
