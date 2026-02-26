import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  link?: string;
}

const projects: Project[] = [
  {
    id: 'saas-platform',
    title: 'SaaS Subscription Platform',
    description:
      'Multi-tenant SaaS application with subscription billing, authentication systems, admin dashboards, and background job processing.',
    stack: ['Ruby on Rails', 'PostgreSQL', 'Stripe', 'Redis'],
  },
  {
    id: 'api-automation',
    title: 'API Automation System',
    description:
      'Backend service integrating multiple third-party APIs with asynchronous processing and workflow automation.',
    stack: ['Rails API', 'Sidekiq', 'PostgreSQL'],
  },
  {
    id: 'performance-optimization',
    title: 'Performance Optimization Project',
    description:
      'Refactored and optimized a legacy Rails system to improve response times, database efficiency, and scalability.',
    stack: ['Ruby on Rails', 'PostgreSQL', 'AWS'],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-500 ease-smooth ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-5'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Left border indicator */}
      <div className="absolute -left-4 top-0 bottom-0 w-px bg-slate-700 group-hover:bg-teal transition-colors duration-200 lg:-left-6" />

      <div className="relative">
        {/* Title */}
        <h3 className="font-medium text-slate-200 text-lg mb-2 group-hover:text-teal transition-colors duration-200">
          <a
            href={project.link || '#'}
            target={project.link ? '_blank' : undefined}
            rel={project.link ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-2"
          >
            {project.title}
            {project.link && (
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal transition-colors duration-200 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0" />
            )}
          </a>
        </h3>

        {/* Description */}
        <p className="text-slate-400 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium text-teal bg-teal/10 rounded-full border border-teal/20 hover:bg-teal/20 transition-colors duration-150"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`mb-24 lg:mb-36 transition-all duration-500 ease-smooth ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Section Title */}
      <div className="flex items-center gap-4 mb-8">
        <span className="h-px w-8 bg-slate-500" />
        <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
          Selected Work
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="space-y-10 lg:space-y-12">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
