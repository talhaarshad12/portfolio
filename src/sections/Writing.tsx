import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Article {
  id: string;
  year: string;
  title: string;
  link: string;
  icon?: string;
}

const articles: Article[] = [
  {
    id: 'system-design',
    year: '2024',
    title: 'Scaling Rails Applications: A System Design Approach',
    link: '#',
  },
  {
    id: 'stripe-webhooks',
    year: '2023',
    title: 'Building Robust Stripe Webhook Handlers in Rails',
    link: '#',
  },
  {
    id: 'api-design',
    year: '2022',
    title: 'RESTful API Design Patterns for Modern Rails Applications',
    link: '#',
  },
  {
    id: 'background-jobs',
    year: '2021',
    title: 'Mastering Background Jobs with Sidekiq and Redis',
    link: '#',
  },
];

function ArticleItem({ article, index }: { article: Article; index: number }) {
  const itemRef = useRef<HTMLDivElement>(null);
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

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={itemRef}
      className={`group transition-all duration-500 ease-smooth ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-5'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <a
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="grid grid-cols-[60px_1fr] sm:grid-cols-[80px_1fr] gap-3 sm:gap-4 items-start">
          {/* Year */}
          <span className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide pt-0.5">
            {article.year}
          </span>

          {/* Title */}
          <h3 className="font-medium text-slate-200 text-sm sm:text-base group-hover:text-teal transition-colors duration-200 flex items-start gap-2">
            {article.title}
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500 group-hover:text-teal transition-all duration-200 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] translate-y-[4px] group-hover:translate-x-0 group-hover:translate-y-0 flex-shrink-0 mt-0.5" />
          </h3>
        </div>
      </a>
    </div>
  );
}

export default function Writing() {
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
      id="writing"
      ref={sectionRef}
      className={`mb-16 sm:mb-20 lg:mb-36 transition-all duration-500 ease-smooth ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Section Title */}
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <span className="h-px w-6 sm:w-8 bg-slate-500" />
        <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-500">
          Writing
        </h2>
      </div>

      {/* Articles List */}
      <div className="space-y-4 sm:space-y-5">
        {articles.map((article, index) => (
          <ArticleItem key={article.id} article={article} index={index} />
        ))}
      </div>
    </section>
  );
}
