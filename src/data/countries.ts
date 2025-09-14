export interface Country {
  name: string;
  code: string;
  flag: string;
  duration: string;
  experience: string;
  placements: number;
}

export const countries: Country[] = [
  {
    name: 'Singapore',
    code: 'SG',
    flag: '🇸🇬',
    duration: '2022 - Present',
    experience: 'Leading APAC recruitment operations',
    placements: 50
  },
  {
    name: 'Germany',
    code: 'DE',
    flag: '🇩🇪',
    duration: '2019 - 2022',
    experience: 'C-level biotech placements',
    placements: 35
  },
  {
    name: 'United States',
    code: 'US',
    flag: '🇺🇸',
    duration: '2017 - 2019',
    experience: 'Medical device & biotech recruitment',
    placements: 30
  },
  {
    name: 'United Kingdom',
    code: 'GB',
    flag: '🇬🇧',
    duration: '2015 - 2017',
    experience: 'International recruitment foundation',
    placements: 25
  },
  {
    name: 'Japan',
    code: 'JP',
    flag: '🇯🇵',
    duration: '2020 - 2021',
    experience: 'Cross-cultural biotech placements',
    placements: 15
  },
  {
    name: 'Australia',
    code: 'AU',
    flag: '🇦🇺',
    duration: '2021 - 2022',
    experience: 'APAC market expansion',
    placements: 20
  }
];
