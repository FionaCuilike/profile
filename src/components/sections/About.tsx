'use client';

import { motion } from 'framer-motion';
import { Globe, Users, Target, Award } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Extensive network across Asia, Europe, and North America with deep understanding of local markets and cultural nuances.'
    },
    {
      icon: Users,
      title: 'Executive Focus',
      description: 'Specialized in C-level and senior executive placements with proven track record in high-stakes recruitment.'
    },
    {
      icon: Target,
      title: 'Industry Expertise',
      description: 'Deep knowledge of biotechnology, pharmaceuticals, medical devices, and high-tech sectors with 8+ years of experience.'
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Successfully placed 200+ executives with 95% retention rate and $2M+ in generated revenue for clients.'
    }
  ];

  return (
    <Section id="about" className="bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            I'm a passionate international recruitment specialist with a unique blend of 
            cross-cultural expertise and deep industry knowledge. My journey spans multiple 
            continents, helping companies and candidates connect across borders.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              My Story
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                Starting my career in London, I quickly realized that the most exciting 
                opportunities in recruitment lay in bridging cultures and markets. This 
                insight led me to pursue international roles across Germany, the United States, 
                and now Singapore.
              </p>
              <p>
                Throughout my journey, I've developed a deep understanding of how cultural 
                nuances impact hiring decisions and candidate expectations. This expertise 
                has been crucial in my success placing executives in diverse markets.
              </p>
              <p>
                Today, I focus on helping biotech and high-tech companies expand globally 
                by finding the right talent, while also helping talented professionals 
                discover opportunities that align with their career aspirations.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl"
          >
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              What Drives Me
            </h4>
            <ul className="space-y-3 text-gray-600 dark:text-gray-300">
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3">•</span>
                Connecting exceptional talent with transformative opportunities
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3">•</span>
                Building bridges between cultures and markets
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3">•</span>
                Contributing to innovation in life sciences and technology
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3">•</span>
                Creating lasting professional relationships
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

// Import Section component
import { Section } from '@/components/ui/Section';
