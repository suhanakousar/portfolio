// Define the Skill interface to match the one in skills-web-3d.tsx
interface Skill {
  id: string;
  name: string;
  level: number; // 1-10
  category: 'frontend' | 'backend' | 'design' | 'tools' | 'soft';
  related: string[]; // Related skill IDs
  icon?: string; // Path to icon image
}

// Define the skills with relationships for the interactive web
export const skillsData: Skill[] = [
  // Frontend skills
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 9,
    category: 'frontend',
    related: ['typescript', 'react', 'vue', 'node'],
    icon: '/client/src/assets/skill-icons/default.png'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    level: 8,
    category: 'frontend',
    related: ['javascript', 'react', 'angular', 'node'],
    icon: '/client/src/assets/skill-icons/default.png'
  },
  {
    id: 'react',
    name: 'React',
    level: 9,
    category: 'frontend',
    related: ['javascript', 'typescript', 'redux', 'next'],
    icon: '/client/src/assets/skill-icons/default.png'
  },
  {
    id: 'next',
    name: 'Next.js',
    level: 8,
    category: 'frontend',
    related: ['react', 'javascript', 'typescript', 'node']
  },
  {
    id: 'vue',
    name: 'Vue.js',
    level: 7,
    category: 'frontend',
    related: ['javascript', 'nuxt']
  },
  {
    id: 'angular',
    name: 'Angular',
    level: 6,
    category: 'frontend',
    related: ['typescript', 'rxjs']
  },
  {
    id: 'redux',
    name: 'Redux',
    level: 8,
    category: 'frontend',
    related: ['react', 'javascript']
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    level: 9,
    category: 'frontend',
    related: ['css', 'react', 'design']
  },
  {
    id: 'css',
    name: 'CSS/SASS',
    level: 9,
    category: 'frontend',
    related: ['html', 'tailwind', 'design']
  },
  {
    id: 'html',
    name: 'HTML',
    level: 9,
    category: 'frontend',
    related: ['css', 'javascript', 'accessibility']
  },
  
  // Backend skills
  {
    id: 'node',
    name: 'Node.js',
    level: 8,
    category: 'backend',
    related: ['javascript', 'typescript', 'express', 'mongodb']
  },
  {
    id: 'express',
    name: 'Express',
    level: 8,
    category: 'backend',
    related: ['node', 'api', 'rest']
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    level: 7,
    category: 'backend',
    related: ['node', 'database', 'graphql']
  },
  {
    id: 'sql',
    name: 'SQL',
    level: 7,
    category: 'backend',
    related: ['database', 'postgres', 'api']
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    level: 7,
    category: 'backend',
    related: ['sql', 'database']
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    level: 6,
    category: 'backend',
    related: ['api', 'node', 'apollo']
  },
  {
    id: 'apollo',
    name: 'Apollo',
    level: 6,
    category: 'backend',
    related: ['graphql', 'react', 'node']
  },
  {
    id: 'rest',
    name: 'REST APIs',
    level: 8,
    category: 'backend',
    related: ['express', 'node', 'api']
  },
  {
    id: 'api',
    name: 'API Design',
    level: 8,
    category: 'backend',
    related: ['rest', 'graphql', 'express']
  },
  {
    id: 'database',
    name: 'Database Design',
    level: 7,
    category: 'backend',
    related: ['mongodb', 'sql', 'postgres']
  },
  
  // Design skills
  {
    id: 'design',
    name: 'UI/UX Design',
    level: 7,
    category: 'design',
    related: ['css', 'figma', 'accessibility']
  },
  {
    id: 'figma',
    name: 'Figma',
    level: 7,
    category: 'design',
    related: ['design', 'prototyping']
  },
  {
    id: 'prototyping',
    name: 'Prototyping',
    level: 6,
    category: 'design',
    related: ['figma', 'design']
  },
  {
    id: 'animation',
    name: 'Web Animation',
    level: 8,
    category: 'design',
    related: ['threejs', 'css', 'framer']
  },
  {
    id: 'framer',
    name: 'Framer Motion',
    level: 8,
    category: 'design',
    related: ['animation', 'react']
  },
  {
    id: 'threejs',
    name: 'Three.js',
    level: 7,
    category: 'design',
    related: ['webgl', 'animation', 'javascript']
  },
  {
    id: 'webgl',
    name: 'WebGL',
    level: 6,
    category: 'design',
    related: ['threejs', 'animation']
  },
  {
    id: 'accessibility',
    name: 'Accessibility',
    level: 7,
    category: 'design',
    related: ['html', 'design', 'testing']
  },
  
  // Tools skills
  {
    id: 'git',
    name: 'Git',
    level: 9,
    category: 'tools',
    related: ['github', 'cicd']
  },
  {
    id: 'github',
    name: 'GitHub',
    level: 9,
    category: 'tools',
    related: ['git', 'cicd']
  },
  {
    id: 'cicd',
    name: 'CI/CD',
    level: 7,
    category: 'tools',
    related: ['git', 'github', 'testing']
  },
  {
    id: 'docker',
    name: 'Docker',
    level: 6,
    category: 'tools',
    related: ['cicd', 'devops']
  },
  {
    id: 'devops',
    name: 'DevOps',
    level: 5,
    category: 'tools',
    related: ['docker', 'aws', 'cicd']
  },
  {
    id: 'aws',
    name: 'AWS',
    level: 6,
    category: 'tools',
    related: ['devops', 'serverless']
  },
  {
    id: 'serverless',
    name: 'Serverless',
    level: 7,
    category: 'tools',
    related: ['aws', 'node', 'cloud']
  },
  {
    id: 'testing',
    name: 'Testing',
    level: 7,
    category: 'tools',
    related: ['jest', 'cypress', 'cicd']
  },
  {
    id: 'jest',
    name: 'Jest',
    level: 7,
    category: 'tools',
    related: ['testing', 'react']
  },
  {
    id: 'cypress',
    name: 'Cypress',
    level: 6,
    category: 'tools',
    related: ['testing', 'e2e']
  },
  {
    id: 'e2e',
    name: 'E2E Testing',
    level: 6,
    category: 'tools',
    related: ['cypress', 'testing']
  },
  
  // Soft skills
  {
    id: 'problem',
    name: 'Problem Solving',
    level: 9,
    category: 'soft',
    related: ['algorithm', 'architecture']
  },
  {
    id: 'algorithm',
    name: 'Algorithms',
    level: 8,
    category: 'soft',
    related: ['problem', 'data']
  },
  {
    id: 'data',
    name: 'Data Structures',
    level: 8,
    category: 'soft',
    related: ['algorithm', 'problem']
  },
  {
    id: 'architecture',
    name: 'Architecture',
    level: 7,
    category: 'soft',
    related: ['problem', 'scalability']
  },
  {
    id: 'scalability',
    name: 'Scalability',
    level: 7,
    category: 'soft',
    related: ['architecture', 'performance']
  },
  {
    id: 'performance',
    name: 'Performance',
    level: 8,
    category: 'soft',
    related: ['scalability', 'optimization']
  },
  {
    id: 'optimization',
    name: 'Optimization',
    level: 8,
    category: 'soft',
    related: ['performance', 'algorithm']
  },
  {
    id: 'communication',
    name: 'Communication',
    level: 9,
    category: 'soft',
    related: ['teamwork', 'leadership']
  },
  {
    id: 'teamwork',
    name: 'Teamwork',
    level: 9,
    category: 'soft',
    related: ['communication', 'leadership']
  },
  {
    id: 'leadership',
    name: 'Leadership',
    level: 8,
    category: 'soft',
    related: ['communication', 'teamwork']
  }
];

export default skillsData;