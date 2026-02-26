import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowUpRight } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  stats?: { label: string; value: string };
  link?: string;
  githubLink?: string;
  technologies: string[];
}

const projects: Project[] = [
  {
    id: 'saas-platform',
    title: 'SaaS Subscription Platform',
    description:
      'Multi-tenant SaaS application with subscription billing, authentication systems, admin dashboards, and background job processing.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
    stats: { label: 'Active Users', value: '2.5K+' },
    link: '#',
    technologies: ['Ruby on Rails', 'PostgreSQL', 'Stripe', 'Redis'],
  },
  {
    id: 'api-automation',
    title: 'API Automation System',
    description:
      'Backend service integrating multiple third-party APIs with asynchronous processing and workflow automation.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop',
    stats: { label: 'API Calls/Day', value: '500K+' },
    link: '#',
    technologies: ['Rails API', 'Sidekiq', 'PostgreSQL'],
  },
  {
    id: 'performance-optimization',
    title: 'Performance Optimization Project',
    description:
      'Refactored and optimized a legacy Rails system to improve response times, database efficiency, and scalability.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
    stats: { label: 'Performance Gain', value: '85%' },
    link: '#',
    githubLink: '#',
    technologies: ['Ruby on Rails', 'PostgreSQL', 'AWS'],
  },
  {
    id: 'rails-gem',
    title: 'Stripe Rails Toolkit',
    description:
      'Open-source gem for simplifying Stripe integration in Rails applications with webhook handling and subscription management.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
    stats: { label: 'Downloads', value: '12K+' },
    link: '#',
    githubLink: '#',
    technologies: ['Ruby', 'Stripe API', 'RSpec'],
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
      { threshold: 0.1 }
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
      <a
        href={project.link || '#'}
        target={project.link ? '_blank' : undefined}
        rel={project.link ? 'noopener noreferrer' : undefined}
        className="block"
      >
        <div className="grid sm:grid-cols-[140px_1fr] lg:grid-cols-[180px_1fr] gap-4 lg:gap-6">
          {/* Image */}
          {project.image && (
            <div className="relative overflow-hidden rounded-lg border border-slate-700/50 bg-slate-800/50 aspect-video sm:aspect-square">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300" />
            </div>
          )}

          {/* Content */}
          <div className="flex flex-col">
            {/* Title */}
            <h3 className="font-medium text-slate-200 text-base sm:text-lg mb-1 group-hover:text-teal transition-colors duration-200 flex items-center gap-2">
              {project.title}
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-teal transition-all duration-200 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] translate-y-[4px] group-hover:translate-x-0 group-hover:translate-y-0" />
            </h3>

            {/* Description */}
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              {project.description}
            </p>

            {/* Stats */}
            {project.stats && (
              <div className="flex items-center gap-2 mb-3">
                {project.githubLink ? (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-teal transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Star className="w-3.5 h-3.5" />
                    <span>{project.stats.value}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <span className="text-teal">{project.stats.value}</span>
                    <span>{project.stats.label}</span>
                  </span>
                )}
              </div>
            )}

            {/* Technologies */}
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-[10px] sm:text-xs font-medium text-teal bg-teal/10 rounded-full border border-teal/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}

export default function Projects() {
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
      id="projects"
      ref={sectionRef}
      className={`mb-16 sm:mb-20 lg:mb-36 transition-all duration-500 ease-smooth ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Section Title */}
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <span className="h-px w-6 sm:w-8 bg-slate-500" />
        <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-500">
          Projects
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="space-y-8 sm:space-y-10 lg:space-y-12">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* View Full Project Archive Link */}
      <div className="mt-8 sm:mt-12 lg:mt-16">
        <Link
          to="/archive"
          className="group inline-flex items-center gap-2 text-sm sm:text-base font-medium text-slate-300 hover:text-teal transition-colors duration-200"
        >
          <span className="relative">
            View Full Project
            <span className="absolute bottom-0 left-0 w-0 h-px bg-teal transition-all duration-300 group-hover:w-full" />
          </span>
          <span className="relative">
            Archive
            <span className="absolute bottom-0 left-0 w-0 h-px bg-teal transition-all duration-300 group-hover:w-full" />
          </span>
          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </section>
  );
}
