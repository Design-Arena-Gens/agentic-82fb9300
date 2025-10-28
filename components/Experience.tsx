const experiences = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc.',
    period: '2022 - Present',
    description: 'Lead development of cloud-native applications using microservices architecture. Mentor junior developers and drive technical decision-making.',
    achievements: [
      'Architected and deployed 5+ production applications',
      'Reduced infrastructure costs by 40% through optimization',
      'Improved application performance by 60%',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Digital Solutions Ltd.',
    period: '2020 - 2022',
    description: 'Developed and maintained multiple client-facing web applications using React and Node.js.',
    achievements: [
      'Built scalable REST APIs serving 100K+ daily requests',
      'Implemented automated testing increasing code coverage to 85%',
      'Collaborated with cross-functional teams on product delivery',
    ],
  },
  {
    title: 'Junior Developer',
    company: 'StartUp Ventures',
    period: '2019 - 2020',
    description: 'Contributed to frontend and backend development of SaaS products.',
    achievements: [
      'Developed responsive UI components with React',
      'Integrated third-party APIs and payment systems',
      'Participated in agile development processes',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Experience
        </h2>
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div key={index}
                 className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{exp.title}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold">{exp.company}</p>
                </div>
                <span className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">{exp.period}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">{exp.description}</p>
              <ul className="space-y-2">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-blue-600 mr-2">▹</span>
                    <span className="text-gray-600 dark:text-gray-400">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
