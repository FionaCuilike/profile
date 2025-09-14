'use client';

import { motion } from 'framer-motion';
import { skills, skillCategories } from '@/data/skills';
import { Section } from '@/components/ui/Section';

export function Skills() {
  const getSkillLevel = (level: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        className={`w-3 h-3 rounded-full ${
          i < level 
            ? 'bg-blue-600 dark:bg-blue-400' 
            : 'bg-gray-200 dark:bg-gray-700'
        }`}
      />
    ));
  };

  return (
    <Section id="skills" className="bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive skill set developed through years of international recruitment 
            experience across diverse markets and industries.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => {
            const categorySkills = skills.filter(skill => skill.category === category);
            
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                  {category}
                </h3>
                
                <div className="space-y-6">
                  {categorySkills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        duration: 0.6, 
                        delay: categoryIndex * 0.2 + skillIndex * 0.1 
                      }}
                      viewport={{ once: true }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                          {skill.name}
                        </h4>
                        <div className="flex space-x-1">
                          {getSkillLevel(skill.level)}
                        </div>
                      </div>
                      <div className="text-sm font-medium text-gray-500 dark:text-gray-400 ml-4">
                        {skill.level}/5
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Expertise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Additional Expertise
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Market Knowledge
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Deep understanding of recruitment markets in 15+ countries, 
                including salary benchmarks, cultural expectations, and regulatory requirements.
              </p>
            </div>
            
            <div className="text-center">
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Technology Proficiency
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Advanced skills in ATS systems, CRM platforms, and recruitment 
                technology tools for efficient candidate sourcing and management.
              </p>
            </div>
            
            <div className="text-center">
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Communication
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Fluent in English and Mandarin, with conversational German and French. 
                Expert in cross-cultural communication and negotiation.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
