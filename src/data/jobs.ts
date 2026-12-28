export interface Job {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export const jobs: Job[] = [
  {
    title: 'Junior Backend Developer',
    company: 'Syngenta Digital',
    duration: 'Jun 2022 - Present',
    description:
      'Developed various web applications using React and Node.js. Worked on scaling services and improving performance.',
  },
  {
    title: 'Fullstack Developer',
    company: 'Stars Poker Club',
    duration: 'May 2021 - Jun 2022',
    description:
      'Built responsive UIs using React and TypeScript. Implemented user-friendly designs and optimized frontend performance.',
  },
  {
    title: 'Trainee Software Developer',
    company: 'Teknisa',
    duration: 'Sep 2020 - May 2021',
    description:
      'Worked with HTML, CSS, and JavaScript to build client websites. Gained experience in full-stack development using Node.js.',
  },
  {
    title: 'Software Development Intern',
    company: 'Teknisa',
    duration: 'Feb 2019 - Mar 2020',
    description:
      'Worked with HTML, CSS, and JavaScript to build client websites. Gained experience in full-stack development using Node.js.',
  },
];
