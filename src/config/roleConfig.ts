import { Role } from '@/hooks/useRole';

export const roleConfig: Record<
  Role,
  {
    title: string;
    sub: string;
    coreSkills: { name: string; level: number }[];
    plusSkills: string[];
    desc: string;
  }
> = {
  publisher: {
    title: 'Web Designer & Publisher',
    sub: 'HTML · CSS · JavaScript',
    coreSkills: [
      { name: 'HTML / CSS', level: 92 },
      { name: 'JavaScript', level: 70 },
      { name: 'Photoshop', level: 80 },
      { name: 'Figma', level: 80 },
    ],
    plusSkills: ['React', 'Java', 'Spring', 'Python', 'Oracle', 'Docker'],
    desc: '웹 디자인과 퍼블리싱을 병행하며\n기획부터 구현까지\n직접 이끈 경험들',
  },
  frontend: {
    title: 'Frontend Developer',
    sub: 'React · Next.js · TypeScript',
    coreSkills: [
      { name: 'HTML / CSS', level: 92 },
      { name: 'JavaScript', level: 70 },
      { name: 'React', level: 65 },
      { name: 'Tailwind', level: 75 },
      { name: 'TypeScript', level: 50 },
    ],
    plusSkills: ['Photoshop', 'Figma', 'Java', 'Spring', 'Python', 'Oracle', 'Docker'],
    desc: '디자인 감각과 개발 역량을 함께\n화면부터 기능까지\n직접 구현한 경험들',
  },
};
