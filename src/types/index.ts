export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  detailedDescription: string;
  category: 'fullstack' | 'web' | 'graphics';
  tags: string[];
  image: string;
  githubUrl: string;
  features: string[];
  techStack: string[];
  role: string;
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend & APIs' | 'Databases' | 'CS & Tools';
  proficiencyLabel: string;
  description: string;
  experienceContext: string;
}

export interface InternshipItem {
  organization: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export interface CertificationItem {
  title: string;
  provider?: string;
  category: string;
}

export interface LearningItem {
  topic: string;
  category: string;
  summary: string;
  status: 'In Progress' | 'Deep Dive' | 'Experimenting';
}

export interface TerminalEntry {
  type: 'input' | 'output' | 'system' | 'error';
  text: string;
}
