export interface Job {
  /** Connects a job in the list to its stop on the map. */
  id: string;
  company: string;
  role: string;
  startYear: number;
  /** Leave out for the current job. */
  endYear?: number;
  description: string;
}

// Newest first. Each job also needs a stop in trail.ts.
export const jobs: Job[] = [
  {
    id: 'syngenta',
    company: 'Syngenta Digital',
    role: 'Software Engineer',
    startYear: 2022,
    description:
      'Python and Java microservices for a farm management platform. I connected vehicle-routing algorithms to Kafka so farm managers spend less time on field rounds, and built predictive features that helped improve product application efficiency by 25%.',
  },
  {
    id: 'stars',
    company: 'Stars Poker Club',
    role: 'Backend Developer',
    startYear: 2021,
    endYear: 2022,
    description:
      'Automated chip deliveries and withdrawals in Python, cutting operations response time by 80%. Built a Node.js service around WhatsApp Web and mentored interns.',
  },
  {
    id: 'teknisa',
    company: 'Teknisa',
    role: 'Software Developer',
    startYear: 2020,
    endYear: 2021,
    description:
      'Fiscal and inventory features for ERP systems, and some of the first production features on a new Angular and PHP framework.',
  },
  {
    id: 'teknisa-intern',
    company: 'Teknisa',
    role: 'Software Engineering Intern',
    startYear: 2019,
    endYear: 2020,
    description:
      'Internal tools for other developers: Git workflow automation, CI/CD pipelines and sprint management.',
  },
];
