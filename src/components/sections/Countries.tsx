'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Users } from 'lucide-react';
import { countries } from '@/data/countries';
import { Section } from '@/components/ui/Section';

export function Countries() {
  return (
    <Section id="countries" className="bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Global Experience
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            International recruitment expertise across multiple countries, 
            each with unique market dynamics and cultural considerations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {countries.map((country, index) => (
            <motion.div
              key={country.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="text-center mb-6">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {country.flag}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                  {country.name}
                </h3>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {country.code}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Clock className="h-4 w-4 mr-3 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">Duration:</span>
                  <span className="ml-2">{country.duration}</span>
                </div>

                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Users className="h-4 w-4 mr-3 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">Placements:</span>
                  <span className="ml-2">{country.placements} executives</span>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {country.experience}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Impact Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Global Impact
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              My international experience has enabled me to understand diverse markets, 
              cultural nuances, and regulatory environments across different regions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Market Knowledge
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Deep understanding of local recruitment markets, 
                salary benchmarks, and cultural expectations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Network Building
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Established extensive professional networks across 
                multiple countries and industries.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Time Zone Expertise
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Experienced in managing cross-timezone recruitment 
                processes and client relationships.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
