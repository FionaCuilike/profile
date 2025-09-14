'use client';

export interface TerminalLine {
  id: string;
  type: 'command' | 'output' | 'error';
  content: string;
  timestamp: Date;
}

export interface Command {
  name: string;
  description: string;
  execute: (args?: string[]) => string[];
}

export const COMMAND_LIBRARY: Record<string, Command> = {
  help: {
    name: 'help',
    description: 'List all available commands',
    execute: () => [
      'Available commands:',
      '  about     - Display personal information',
      '  skills    - Show core competencies',
      '  experience - List work history',
      '  countries - Display countries worked in',
      '  contact   - Show contact information',
      '  clear     - Clear terminal screen',
      '  help      - Show this help message'
    ]
  },
  
  about: {
    name: 'about',
    description: 'Display personal information and background',
    execute: () => [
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
    ]
  },

  skills: {
    name: 'skills',
    description: 'Show core competencies and expertise areas',
    execute: () => [
      'Core Competencies:',
      '',
      'Recruitment:',
      '  Executive Search ★★★★★',
      '  Candidate Sourcing ★★★★★',
      '  Client Relationship Management ★★★★★',
      '  Market Mapping ★★★★☆',
      '  Salary Benchmarking ★★★★☆',
      '',
      'Industry Expertise:',
      '  Biotechnology ★★★★★',
      '  Pharmaceuticals ★★★★★',
      '  Medical Devices ★★★★☆',
      '  High-Tech ★★★★☆',
      '  Life Sciences ★★★★★',
      '',
      'International:',
      '  Cross-Cultural Communication ★★★★★',
      '  Global Market Knowledge ★★★★★',
      '  Multilingual Recruitment ★★★★☆',
      '  International Compliance ★★★★☆'
    ]
  },

  experience: {
    name: 'experience',
    description: 'List professional work history',
    execute: () => [
      'Professional Experience:',
      '',
      'Senior Recruitment Consultant at TechRecruit Global',
      'Location: Singapore | Duration: 2022 - Present',
      'Description: Leading high-tech recruitment across APAC region',
      'Key Achievements:',
      '  • Placed 50+ senior executives in biotech companies',
      '  • Generated $2M+ in revenue through strategic placements',
      '  • Built network of 500+ candidates across 15 countries',
      '',
      'Principal Consultant at BioTalent Solutions',
      'Location: Germany | Duration: 2019 - 2022',
      'Description: C-level placements for European biotech startups',
      'Key Achievements:',
      '  • Led team of 8 recruitment consultants',
      '  • Achieved 95% candidate retention rate',
      '  • Expanded operations to 5 new European markets'
    ]
  },

  countries: {
    name: 'countries',
    description: 'Display countries worked in with details',
    execute: () => [
      'Countries Worked In:',
      '',
      '🇸🇬 Singapore',
      'Duration: 2022 - Present',
      'Experience: Leading APAC recruitment operations',
      'Placements: 50 executives',
      '',
      '🇩🇪 Germany',
      'Duration: 2019 - 2022',
      'Experience: C-level biotech placements',
      'Placements: 35 executives',
      '',
      '🇺🇸 United States',
      'Duration: 2017 - 2019',
      'Experience: Medical device & biotech recruitment',
      'Placements: 30 executives'
    ]
  },

  contact: {
    name: 'contact',
    description: 'Show contact information and social links',
    execute: () => [
      'Contact Information:',
      '',
      'Email: xiaoju.cui@example.com',
      'Phone: +65 1234 5678',
      'LinkedIn: https://linkedin.com/in/xiaojucui',
      '',
      'Available for:',
      '• Executive search consultations',
      '• International recruitment projects',
      '• Cross-cultural hiring strategies',
      '• Market expansion planning'
    ]
  },

  clear: {
    name: 'clear',
    description: 'Clear terminal screen',
    execute: () => []
  }
};
