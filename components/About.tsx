export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            I'm a passionate full-stack developer with expertise in building scalable web applications.
            With a strong foundation in both frontend and backend technologies, I create seamless user
            experiences backed by robust server-side architectures.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            I specialize in modern JavaScript frameworks, cloud technologies, and agile development practices.
            My approach combines technical excellence with creative problem-solving to deliver solutions that
            exceed expectations.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            When I'm not coding, I contribute to open-source projects, write technical articles, and stay
            updated with the latest industry trends and best practices.
          </p>
        </div>
      </div>
    </section>
  );
}
