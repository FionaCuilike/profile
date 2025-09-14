'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/utils/constants';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: SITE_CONFIG.links.email,
      href: `mailto:${SITE_CONFIG.links.email}`,
      description: 'Send me an email for inquiries'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: SITE_CONFIG.links.phone,
      href: `tel:${SITE_CONFIG.links.phone}`,
      description: 'Call me directly'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: 'linkedin.com/in/xiaojucui',
      href: SITE_CONFIG.links.linkedin,
      description: 'Connect on LinkedIn'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Singapore',
      href: '#',
      description: 'Based in Singapore, serving globally'
    }
  ];

  const services = [
    'Executive Search & Placement',
    'International Recruitment Strategy',
    'Cross-Cultural Hiring Consultation',
    'Market Expansion Planning',
    'Talent Pipeline Development',
    'Compensation Benchmarking'
  ];

  return (
    <Section id="contact" className="bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ready to discuss your recruitment needs or explore new opportunities? 
            I'd love to hear from you and see how we can work together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Get In Touch
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Whether you're a company looking for exceptional talent or a professional 
                seeking your next opportunity, I'm here to help make the right connections.
              </p>
            </div>

            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.title}
                  href={method.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors duration-200">
                    <method.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                      {method.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      {method.value}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {method.description}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Response Time
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                I typically respond to inquiries within 24 hours. For urgent matters, 
                please call directly or mention "URGENT" in your email subject line.
              </p>
            </div>
          </motion.div>

          {/* Services & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Services I Offer
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <motion.div
                    key={service}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center p-3 rounded-lg bg-gray-50 dark:bg-gray-800"
                  >
                    <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {service}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
              <h4 className="text-xl font-semibold mb-4">
                Ready to Get Started?
              </h4>
              <p className="text-blue-100 mb-6">
                Let's discuss how I can help you find the right talent or 
                discover your next career opportunity.
              </p>
              
              <div className="space-y-4">
                <Button
                  asChild
                  className="w-full bg-white text-blue-600 hover:bg-gray-100"
                >
                  <a href={`mailto:${SITE_CONFIG.links.email}?subject=Recruitment Inquiry`}>
                    <Send className="h-4 w-4 mr-2" />
                    Send Email
                  </a>
                </Button>
                
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-white text-white hover:bg-white hover:text-blue-600"
                >
                  <a href={SITE_CONFIG.links.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4 mr-2" />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Available for both short-term projects and long-term partnerships
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
