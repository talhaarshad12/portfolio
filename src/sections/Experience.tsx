import { useEffect, useRef, useState } from 'react';
import { ExternalLink, FileText } from 'lucide-react';

interface ExperienceItem {
  id: string;
  date: string;
  title: string;
  company?: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  link?: string;
}

const experiences: ExperienceItem[] = [
  {
    id: 'senior-ror',
    date: '2016 — Present',
    title: 'Senior Ruby on Rails Developer',
    location: 'Remote',
    description:
      'Architect and develop scalable SaaS platforms and API-driven systems for startups and growing businesses.',
    responsibilities: [
      'Design and build RESTful APIs using Ruby on Rails',
      'Implement Stripe subscription systems and payment workflows',
      'Optimize PostgreSQL databases for performance and scaling',
      'Lead backend refactoring and Rails version upgrades',
      'Integrate third-party APIs and automation services',
      'Build background processing systems using Redis and Sidekiq',
    ],
    technologies: [
      'Ruby',
      'Ruby on Rails',
      'PostgreSQL',
      'Redis',
      'Sidekiq',
      'Stripe',
      'REST APIs',
      'AWS',
      'Heroku',
    ],
  },
  {
    id: 'fullstack',
    date: '2014 — 2016',
    title: 'Full-Stack Engineer',
    description:
      'Delivered end-to-end web applications combining Rails backend systems with modern frontend frameworks.',
    responsibilities: [
      'Built responsive interfaces using React and JavaScript',
      'Designed API-driven architectures for web and mobile apps',
      'Managed deployment pipelines and CI/CD workflows',
      'Collaborated with cross-functional teams to deliver scalable solutions',
    ],
    technologies: ['Ruby on Rails', 'React', 'Next.js', 'JavaScript', 'MySQL', 'Git'],
  },
];

function ExperienceCard({
  experience,
  index,
}: {
  experience: ExperienceItem;
  index: number;
}) {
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
      className={`group relative grid pb-1 transition-all duration-500 ease-smooth sm:grid-cols-[100px_1fr] lg:grid-cols-[120px_1fr] gap-4 lg:gap-8 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-5'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Date Column */}
      <div className="mb-1 lg:mb-0">
        <span className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide">
          {experience.date}
        </span>
      </div>

      {/* Content Column */}
      <div className="relative">
        {/* Left border indicator */}
        <div className="absolute -left-3 sm:-left-4 top-0 bottom-0 w-px bg-transparent group-hover:bg-teal/30 transition-colors duration-200 lg:-left-6" />

        {/* Title */}
        <h3 className="font-medium text-slate-200 text-base sm:text-lg mb-1 group-hover:text-teal transition-colors duration-200">
          <a
            href={experience.link || '#'}
            target={experience.link ? '_blank' : undefined}
            rel={experience.link ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-2"
          >
            {experience.title}
            {experience.link && (
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500 group-hover:text-teal transition-colors duration-200 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0" />
            )}
          </a>
        </h3>

        {/* Location */}
        {experience.location && (
          <p className="text-xs sm:text-sm text-slate-500 mb-2 sm:mb-3">{experience.location}</p>
        )}

        {/* Description */}
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
          {experience.description}
        </p>

        {/* Responsibilities */}
        <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
          {experience.responsibilities.map((responsibility, idx) => (
            <li
              key={idx}
              className="text-slate-400 text-xs sm:text-sm leading-relaxed flex items-start gap-2"
            >
              <span className="text-teal mt-1 w-1 h-1 rounded-full bg-teal flex-shrink-0" />
              {responsibility}
            </li>
          ))}
        </ul>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium text-teal bg-teal/10 rounded-full border border-teal/20 hover:bg-teal/20 transition-colors duration-150"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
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
      id="experience"
      ref={sectionRef}
      className={`mb-16 sm:mb-20 lg:mb-36 transition-all duration-500 ease-smooth ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Section Title */}
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <span className="h-px w-6 sm:w-8 bg-slate-500" />
        <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-500">
          Experience
        </h2>
      </div>

      {/* Experience Items */}
      <div className="space-y-10 sm:space-y-12 lg:space-y-16">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            index={index}
          />
        ))}
      </div>

      {/* View Full Résumé Link */}
      <div className="mt-8 sm:mt-12 lg:mt-16">
        <a
          href="/resume.pdf"
          className="group inline-flex items-center gap-2 text-sm sm:text-base font-medium text-slate-300 hover:text-teal transition-colors duration-200"
        >
          <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="relative">
            View Full Résumé
            <span className="absolute bottom-0 left-0 w-0 h-px bg-teal transition-all duration-300 group-hover:w-full" />
          </span>
        </a>
      </div>
    </section>
  );
}
