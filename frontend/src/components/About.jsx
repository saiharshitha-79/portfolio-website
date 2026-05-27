import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold mb-4">Get to know me!</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              I am a driven Software Engineering student with a strong foundation in modern web technologies. My journey started with a fascination for how things work on the internet, leading me to pursue a degree in Computer Science.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              When I'm not coding, you can find me reading tech blogs, contributing to open-source projects, or exploring new frameworks. I'm currently looking for internship opportunities where I can apply my skills and grow as a developer.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center">
              <h4 className="text-4xl font-bold text-blue-600 mb-2">3+</h4>
              <p className="text-sm text-gray-500">Years of Coding</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center">
              <h4 className="text-4xl font-bold text-purple-600 mb-2">15+</h4>
              <p className="text-sm text-gray-500">Projects Completed</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center col-span-2">
              <h4 className="text-4xl font-bold text-green-500 mb-2">4.0</h4>
              <p className="text-sm text-gray-500">Current GPA</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
