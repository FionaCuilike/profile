'use client';

import { TERMINAL_COMMANDS } from '@/utils/constants';
import { experiences } from '@/data/experience';
import { skills, skillCategories } from '@/data/skills';
import { countries } from '@/data/countries';
import { SITE_CONFIG } from '@/utils/constants';

export interface CommandResponse {
  output: string[];
  success: boolean;
}

export function parseCommand(input: string): CommandResponse {
  const command = input.trim().toLowerCase();
  
  switch (command) {
    case 'help':
      return {
        output: [
          'Available commands:',
          ...Object.entries(TERMINAL_COMMANDS).map(([cmd, desc]) => `  ${cmd} - ${desc}`)
        ],
        success: true
      };

    case 'about':
      return {
        output: [
          'Xiaoju Cui - International Recruitment Specialist',
          '',
          'I specialize in high-tech and biotech recruitment across multiple countries.',
          'With over 8 years of experience, I have successfully placed 200+ executives',
          'in leading companies across Asia, Europe, and North America.',
          '',
          'Key strengths:',
          '• Cross-cultural communication',
          '• Executive search expertise',
          '• International market knowledge',
          '• Multilingual capabilities'
        ],
        success: true
      };

    case 'skills':
      return {
        output: [
          'Core Competencies:',
          '',
          ...skillCategories.map(category => {
            const categorySkills = skills.filter(skill => skill.category === category);
            return [
              `${category}:`,
              ...categorySkills.map(skill => 
                `  ${skill.name} ${'★'.repeat(skill.level)}${'☆'.repeat(5 - skill.level)}`
              )
            ].join('\n');
          })
        ],
        success: true
      };

    case 'experience':
      return {
        output: [
          'Professional Experience:',
          '',
          ...experiences.map(exp => [
            `${exp.role} at ${exp.company}`,
            `Location: ${exp.country} | Duration: ${exp.duration}`,
            `Description: ${exp.description}`,
            'Key Achievements:',
            ...exp.achievements.map(achievement => `  • ${achievement}`),
            ''
          ].join('\n'))
        ],
        success: true
      };

    case 'countries':
      return {
        output: [
          'Countries Worked In:',
          '',
          ...countries.map(country => [
            `${country.flag} ${country.name}`,
            `Duration: ${country.duration}`,
            `Experience: ${country.experience}`,
            `Placements: ${country.placements} executives`,
            ''
          ].join('\n'))
        ],
        success: true
      };

    case 'contact':
      return {
        output: [
          'Contact Information:',
          '',
          `Email: ${SITE_CONFIG.links.email}`,
          `Phone: ${SITE_CONFIG.links.phone}`,
          `LinkedIn: ${SITE_CONFIG.links.linkedin}`,
          '',
          'Available for:',
          '• Executive search consultations',
          '• International recruitment projects',
          '• Cross-cultural hiring strategies',
          '• Market expansion planning'
        ],
        success: true
      };

    case 'clear':
      return {
        output: [],
        success: true
      };

    default:
      return {
        output: [
          `Command not found: ${command}`,
          'Type "help" to see available commands.'
        ],
        success: false
      };
  }
}
