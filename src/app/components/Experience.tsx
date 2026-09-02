import { SectionHeader } from './SectionHeader';
import { ExperienceCard } from './ExperienceCard';

const experiences = [
  {
    title: 'Senior Full-Stack Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    achievements: [
      'Led development of a microservices architecture serving 2M+ users, improving system reliability by 40%',
      'Architected and implemented real-time collaboration features using WebSockets and Redis',
      'Mentored team of 5 junior developers, establishing coding standards and review processes',
      'Optimized application performance, reducing initial load time by 60% through code splitting and lazy loading',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    title: 'Full-Stack Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    period: '2020 - 2022',
    achievements: [
      'Built and shipped 15+ features for SaaS platform, increasing user engagement by 35%',
      'Designed and developed RESTful APIs with comprehensive documentation and testing',
      'Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes',
      'Collaborated with design team to create responsive, accessible user interfaces',
    ],
    technologies: ['React', 'Next.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Jest'],
  },
  {
    title: 'Frontend Developer',
    company: 'Digital Agency Co.',
    location: 'New York, NY',
    period: '2019 - 2020',
    achievements: [
      'Developed pixel-perfect, responsive websites for 20+ clients across various industries',
      'Integrated third-party APIs and services including payment gateways and analytics',
      'Improved website performance scores to 90+ on Google Lighthouse',
      'Created reusable component library that reduced development time by 25%',
    ],
    technologies: ['React', 'JavaScript', 'Sass', 'WordPress', 'Figma'],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Career Journey"
          title="Professional Experience"
          subtitle="A timeline of my professional growth and key contributions"
        />

        <div className="relative">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
