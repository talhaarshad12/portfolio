import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MouseGradient from '../components/MouseGradient';

interface ArchiveProject {
  year: string;
  title: string;
  madeAt?: string;
  builtWith: string[];
  link?: string;
  linkLabel?: string;
}

const archiveProjects: ArchiveProject[] = [
  {
    year: '2024',
    title: 'SaaS Subscription Platform',
    madeAt: 'Freelance',
    builtWith: ['Ruby on Rails', 'PostgreSQL', 'Stripe', 'Redis', 'Sidekiq'],
    link: '#',
    linkLabel: 'saas-platform.com',
  },
  {
    year: '2024',
    title: 'API Automation System',
    madeAt: 'Remote Contract',
    builtWith: ['Rails API', 'Sidekiq', 'PostgreSQL', 'Redis'],
    link: '#',
    linkLabel: 'api-docs.io',
  },
  {
    year: '2023',
    title: 'Performance Optimization Project',
    madeAt: 'Consulting',
    builtWith: ['Ruby on Rails', 'PostgreSQL', 'AWS', 'New Relic'],
    link: '#',
    linkLabel: 'case-study',
  },
  {
    year: '2023',
    title: 'Stripe Rails Toolkit',
    madeAt: 'Open Source',
    builtWith: ['Ruby', 'Stripe API', 'RSpec', 'GitHub Actions'],
    link: 'https://github.com',
    linkLabel: 'GitHub',
  },
  {
    year: '2022',
    title: 'E-commerce Payment Integration',
    madeAt: 'Startup',
    builtWith: ['Ruby on Rails', 'Stripe', 'PayPal API', 'React'],
    link: '#',
    linkLabel: 'shop-demo.app',
  },
  {
    year: '2022',
    title: 'Background Job Processing Framework',
    madeAt: 'Internal Tool',
    builtWith: ['Sidekiq', 'Redis', 'Ruby', 'Docker'],
    link: '#',
    linkLabel: 'Internal',
  },
  {
    year: '2021',
    title: 'Multi-tenant SaaS Architecture',
    madeAt: 'Consulting',
    builtWith: ['Ruby on Rails', 'PostgreSQL', 'Apartment', 'AWS'],
    link: '#',
    linkLabel: 'architecture.io',
  },
  {
    year: '2021',
    title: 'Real-time Notification System',
    madeAt: 'Remote Contract',
    builtWith: ['Rails', 'ActionCable', 'Redis', 'WebSockets'],
    link: '#',
    linkLabel: 'notifications.dev',
  },
  {
    year: '2020',
    title: 'Webhook Management Platform',
    madeAt: 'Freelance',
    builtWith: ['Ruby on Rails', 'PostgreSQL', 'Sidekiq', 'Heroku'],
    link: '#',
    linkLabel: 'webhooks.io',
  },
  {
    year: '2020',
    title: 'Database Performance Monitor',
    madeAt: 'Internal Tool',
    builtWith: ['Ruby', 'PostgreSQL', 'Grafana', 'Prometheus'],
    link: '#',
    linkLabel: 'Internal',
  },
  {
    year: '2019',
    title: 'API Gateway Service',
    madeAt: 'Enterprise Client',
    builtWith: ['Rails API', 'Redis', 'Nginx', 'Docker', 'AWS'],
    link: '#',
    linkLabel: 'gateway.io',
  },
  {
    year: '2019',
    title: 'Subscription Billing Engine',
    madeAt: 'SaaS Startup',
    builtWith: ['Ruby on Rails', 'Stripe', 'PostgreSQL', 'Sidekiq'],
    link: '#',
    linkLabel: 'billing-engine.com',
  },
  {
    year: '2018',
    title: 'Rails Authentication Gem',
    madeAt: 'Open Source',
    builtWith: ['Ruby', 'JWT', 'RSpec', 'Travis CI'],
    link: 'https://github.com',
    linkLabel: 'GitHub',
  },
  {
    year: '2018',
    title: 'Microservices Migration',
    madeAt: 'Enterprise Client',
    builtWith: ['Ruby on Rails', 'Docker', 'Kubernetes', 'gRPC'],
    link: '#',
    linkLabel: 'Case Study',
  },
  {
    year: '2017',
    title: 'CI/CD Pipeline Automation',
    madeAt: 'Internal Tool',
    builtWith: ['Ruby', 'Jenkins', 'Docker', 'AWS CodePipeline'],
    link: '#',
    linkLabel: 'Internal',
  },
  {
    year: '2017',
    title: 'Legacy Rails Upgrade',
    madeAt: 'Consulting',
    builtWith: ['Ruby on Rails', 'RSpec', 'Capybara', 'Selenium'],
    link: '#',
    linkLabel: 'upgrade.guide',
  },
  {
    year: '2016',
    title: 'RESTful API Design Patterns',
    madeAt: 'Open Source',
    builtWith: ['Ruby on Rails', 'Swagger', 'JSON:API'],
    link: 'https://github.com',
    linkLabel: 'GitHub',
  },
  {
    year: '2016',
    title: 'Caching Strategy Implementation',
    madeAt: 'E-commerce',
    builtWith: ['Redis', 'Rails', 'Memcached', 'Varnish'],
    link: '#',
    linkLabel: 'performance.io',
  },
  {
    year: '2015',
    title: 'Full-Stack Dashboard Application',
    madeAt: 'Startup',
    builtWith: ['Ruby on Rails', 'React', 'D3.js', 'PostgreSQL'],
    link: '#',
    linkLabel: 'dashboard.app',
  },
  {
    year: '2014',
    title: 'Content Management System',
    madeAt: 'Agency',
    builtWith: ['Ruby on Rails', 'jQuery', 'MySQL', 'Bootstrap'],
    link: '#',
    linkLabel: 'cms-demo.com',
  },
];

export default function Archive() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      className={`min-h-screen bg-navy text-slate-50 transition-opacity duration-600 relative ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <MouseGradient />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16 relative z-10">
        {/* Back Link */}
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-sm font-medium text-teal hover:text-teal-light transition-colors duration-200 mb-8 lg:mb-12"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
          Umar Shk.
        </Link>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 mb-10 lg:mb-16">
          All Projects
        </h1>

        {/* Table */}
        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-2 text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider w-16">
                  Year
                </th>
                <th className="text-left py-3 px-2 text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider">
                  Project
                </th>
                <th className="text-left py-3 px-2 text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider w-32 sm:w-40">
                  Made at
                </th>
                <th className="text-left py-3 px-2 text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider">
                  Built with
                </th>
                <th className="text-left py-3 px-2 text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider w-32 sm:w-48">
                  Link
                </th>
              </tr>
            </thead>
            <tbody>
              {archiveProjects.map((project, index) => (
                <tr
                  key={`${project.year}-${index}`}
                  className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors duration-200 group"
                >
                  {/* Year */}
                  <td className="py-4 px-2 text-sm text-slate-500 font-mono">
                    {project.year}
                  </td>

                  {/* Project Title */}
                  <td className="py-4 px-2">
                    <span className="text-sm sm:text-base font-medium text-slate-200 group-hover:text-teal transition-colors duration-200">
                      {project.title}
                    </span>
                  </td>

                  {/* Made At */}
                  <td className="py-4 px-2">
                    <span className="text-sm text-slate-400">
                      {project.madeAt || '—'}
                    </span>
                  </td>

                  {/* Built With */}
                  <td className="py-4 px-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.builtWith.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] sm:text-xs font-medium text-teal bg-teal/10 rounded-full border border-teal/20 whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Link */}
                  <td className="py-4 px-2">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-teal transition-colors duration-200 group/link"
                      >
                        <span className="truncate max-w-[100px] sm:max-w-[140px]">
                          {project.linkLabel}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0 opacity-0 group-hover/link:opacity-100 transition-opacity duration-200" />
                      </a>
                    ) : (
                      <span className="text-sm text-slate-600">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <footer className="mt-16 lg:mt-24 pt-8 border-t border-slate-800/50">
          <p className="text-sm text-slate-500">
            Built with a focus on performance, clarity, and long-term scalability.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
            <span>© {new Date().getFullYear()}</span>
            <span>·</span>
            <span>Umar Shk.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
