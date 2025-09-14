export interface Skill {
  name: string;
  level: number; // 1-5 scale
  category: string;
}

export const skills: Skill[] = [
  // Core Recruitment Skills
  { name: 'Executive Search', level: 5, category: 'Recruitment' },
  { name: 'Candidate Sourcing', level: 5, category: 'Recruitment' },
  { name: 'Client Relationship Management', level: 5, category: 'Recruitment' },
  { name: 'Market Mapping', level: 4, category: 'Recruitment' },
  { name: 'Salary Benchmarking', level: 4, category: 'Recruitment' },
  
  // Industry Expertise
  { name: 'Biotechnology', level: 5, category: 'Industry' },
  { name: 'Pharmaceuticals', level: 5, category: 'Industry' },
  { name: 'Medical Devices', level: 4, category: 'Industry' },
  { name: 'High-Tech', level: 4, category: 'Industry' },
  { name: 'Life Sciences', level: 5, category: 'Industry' },
  
  // International Experience
  { name: 'Cross-Cultural Communication', level: 5, category: 'International' },
  { name: 'Global Market Knowledge', level: 5, category: 'International' },
  { name: 'Multilingual Recruitment', level: 4, category: 'International' },
  { name: 'International Compliance', level: 4, category: 'International' },
  
  // Languages
  { name: 'English', level: 5, category: 'Languages' },
  { name: 'Mandarin', level: 5, category: 'Languages' },
  { name: 'German', level: 3, category: 'Languages' },
  { name: 'French', level: 2, category: 'Languages' }
];

export const skillCategories = [
  'Recruitment',
  'Industry', 
  'International',
  'Languages'
];
