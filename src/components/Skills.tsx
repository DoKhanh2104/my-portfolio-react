import React from 'react'

interface Skill {
  name: string
  icon: string
  color: string
}

const skills: Skill[] = [
  {
    name: 'HTML',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    color: 'border-orange-500',
  },
  {
    name: 'CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    color: 'border-blue-500',
  },
  {
    name: 'Javascript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    color: 'border-blue-500',
  },
  {
    name: 'Java',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    color: 'border-blue-500',
  },
  {
    name: 'Typescript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    color: 'border-blue-600',
  },
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    color: 'border-cyan-400',
  },

  {
    name: 'Tailwind',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    color: 'border-cyan-500',
  },
  {
    name: 'NodeJS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    color: 'border-green-500',
  },
  {
    name: 'Spring',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
    color: 'border-green-500',
  },
  {
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    color: 'border-green-500',
  },
  {
    name: 'Docker',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    color: 'border-green-500',
  },
  {
    name: 'MySQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    color: 'border-green-500',
  },
  {
    name: 'PostgreSQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    color: 'border-green-500',
  },
  {
    name: 'MongoDB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    color: 'border-green-500',
  },
]

const Skills: React.FC = () => {
  return (
    <section id='skills' className='py-20 bg-main text-primary'>
      <div className='container mx-auto px-4 mb-10 text-center'>
        <h2 className='text-3xl md:text-4xl font-bold mb-4 text-primary'>
          My <span className='text-accent'>Skills</span>
        </h2>
        <p className='text-secondary'>Languages and Tools I use</p>
      </div>

      <div
        className='relative w-full overflow-hidden py-4
          [mask-image:_linear-gradient(to_right,transparent_0,_black_64px,_black_calc(100%-64px),transparent_100%)]
      '
      >
        <div className='flex w-max animate-infinite-scroll gap-8 px-16'>
          {skills.map((skill, index) => (
            <SkillCard key={`list1-${index}`} skill={skill} />
          ))}

          {skills.map((skill, index) => (
            <SkillCard key={`list2-${index}`} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  )
}

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => {
  return (
    <div
      className={`
      relative shrink-0 w-32 h-32 md:w-40 md:h-40 
      bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl 
      flex flex-col items-center justify-center gap-3
      transition-all duration-300 ease-in-out
      shadow-lg shadow-cyan-500/10
      
      hover:scale-110 hover:bg-cyan-500/10 hover:shadow-lg hover:shadow-cyan-500/30
      hover:border-cyan-400/50
      ${skill.color} 
    `}
    >
      <img
        src={skill.icon}
        alt={skill.name}
        className='w-12 h-12 md:w-16 md:h-16 object-contain'
      />
      <span className='font-semibold text-sm md:text-base text-primary'>
        {skill.name}
      </span>
    </div>
  )
}

export default Skills
