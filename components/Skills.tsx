import { FaReact, FaNode, FaPython, FaDocker, FaAws, FaGitAlt } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiPostgresql, SiMongodb, SiTailwindcss, SiGraphql } from 'react-icons/si';

const skills = [
  { name: 'React', icon: FaReact, color: 'text-blue-500' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'text-gray-900 dark:text-white' },
  { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' },
  { name: 'Node.js', icon: FaNode, color: 'text-green-600' },
  { name: 'Python', icon: FaPython, color: 'text-yellow-500' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-700' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
  { name: 'GraphQL', icon: SiGraphql, color: 'text-pink-600' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500' },
  { name: 'Docker', icon: FaDocker, color: 'text-blue-600' },
  { name: 'AWS', icon: FaAws, color: 'text-orange-500' },
  { name: 'Git', icon: FaGitAlt, color: 'text-red-600' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Skills & Technologies
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div key={skill.name}
                 className="flex flex-col items-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <skill.icon className={`text-5xl mb-3 ${skill.color}`} />
              <span className="text-gray-700 dark:text-gray-300 font-semibold">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
