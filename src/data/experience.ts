export interface Experience {
  id: string;
  company: string;
  role: string;
  country: string;
  duration: string;
  description: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'TechRecruit Global',
    role: 'Senior Recruitment Consultant',
    country: 'Singapore',
    duration: '2022 - Present',
    description: 'Leading high-tech recruitment across APAC region with focus on biotech and pharmaceutical sectors.',
    achievements: [
      'Placed 50+ senior executives in biotech companies',
      'Generated $2M+ in revenue through strategic placements',
      'Built network of 500+ candidates across 15 countries'
    ]
  },
  {
    id: '2',
    company: 'BioTalent Solutions',
    role: 'Principal Consultant',
    country: 'Germany',
    duration: '2019 - 2022',
    description: 'Specialized in C-level placements for European biotech startups and established pharmaceutical companies.',
    achievements: [
      'Led team of 8 recruitment consultants',
      'Achieved 95% candidate retention rate',
      'Expanded operations to 5 new European markets'
    ]
  },
  {
    id: '3',
    company: 'MedTech Recruiters',
    role: 'Senior Consultant',
    country: 'United States',
    duration: '2017 - 2019',
    description: 'Focused on medical device and biotech recruitment across North American markets.',
    achievements: [
      'Closed 30+ executive placements',
      'Developed specialized biotech candidate pipeline',
      'Increased client satisfaction scores by 40%'
    ]
  },
  {
    id: '4',
    company: 'Global Talent Partners',
    role: 'Recruitment Consultant',
    country: 'United Kingdom',
    duration: '2015 - 2017',
    description: 'Started career in international recruitment with focus on technology and life sciences sectors.',
    achievements: [
      'Successfully placed 25+ mid-senior level professionals',
      'Built expertise in cross-cultural recruitment',
      'Developed multilingual communication skills'
    ]
  }
];
