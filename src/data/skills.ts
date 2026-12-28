export interface SkillGroup {
  name: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { name: 'Languages', items: ['Python', 'Java', 'Node.js', 'JavaScript', 'PHP'] },
  { name: 'Cloud', items: ['AWS', 'Docker', 'Kubernetes', 'ArgoCD', 'CircleCI'] },
  { name: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB'] },
  { name: 'Messaging', items: ['Kafka', 'SQS', 'SNS'] },
  { name: 'Certification', items: ['AWS Solutions Architect Associate (2025)'] },
];
