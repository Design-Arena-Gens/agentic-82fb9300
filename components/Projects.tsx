const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment processing, inventory management, and admin dashboard',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
    image: 'bg-gradient-to-br from-blue-400 to-blue-600',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates and team collaboration features',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    image: 'bg-gradient-to-br from-purple-400 to-purple-600',
  },
  {
    title: 'AI Content Generator',
    description: 'AI-powered content creation platform using machine learning for text and image generation',
    tech: ['Python', 'FastAPI', 'React', 'OpenAI'],
    image: 'bg-gradient-to-br from-green-400 to-green-600',
  },
  {
    title: 'Real-Time Analytics Dashboard',
    description: 'Business intelligence dashboard with live data visualization and reporting capabilities',
    tech: ['Vue.js', 'GraphQL', 'Redis', 'D3.js'],
    image: 'bg-gradient-to-br from-orange-400 to-orange-600',
  },
  {
    title: 'Social Media API',
    description: 'RESTful API for social media platform with authentication, posts, comments, and likes',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    image: 'bg-gradient-to-br from-pink-400 to-pink-600',
  },
  {
    title: 'DevOps Pipeline',
    description: 'Automated CI/CD pipeline with testing, deployment, and monitoring infrastructure',
    tech: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS'],
    image: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.title}
                 className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
              <div className={`h-48 ${project.image} flex items-center justify-center`}>
                <span className="text-white text-2xl font-bold">{project.title}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
