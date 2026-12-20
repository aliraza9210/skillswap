export const SKILL_CATEGORIES = [
  'Web Development',
  'Mobile Development',
  'AI & Machine Learning',
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Photography',
  'Business',
  'Finance',
  'Languages',
  'Academic',
  'Career',
  'Software',
  'Office/Productivity',
  'E-commerce',
  'Communication',
  'Other',
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];
