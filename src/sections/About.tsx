import { useEffect, useRef, useState } from 'react';

export default function About() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`mb-16 sm:mb-20 lg:mb-36 transition-all duration-500 ease-smooth ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Mobile Section Title */}
      <div className="lg:hidden flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <span className="h-px w-6 sm:w-8 bg-slate-500" />
        <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-500">
          About
        </h2>
      </div>

      <div className="space-y-3 sm:space-y-4 text-slate-400 text-sm sm:text-base leading-relaxed">
        <p>
          I'm a backend-focused Ruby on Rails engineer with over 10 years of experience building 
          production-grade SaaS products, RESTful APIs, and scalable web applications. I specialize 
          in architecting clean backend systems that are secure, maintainable, and designed for 
          long-term growth.
        </p>
        <p>
          My work sits at the intersection of product thinking and engineering execution — where 
          business requirements translate into robust backend architecture. I enjoy solving complex 
          technical challenges, optimizing performance, and designing APIs that power modern web 
          and mobile applications.
        </p>
        <p>
          Over the years, I've partnered with startups and established businesses to deliver 
          mission-critical applications, including SaaS platforms, internal dashboards, automation 
          systems, and subscription-based products. I've worked extensively with payment systems 
          like{' '}
          <a
            href="https://stripe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal hover:text-teal-light transition-colors duration-200 link-underline"
          >
            Stripe
          </a>
          , building secure billing logic, subscription workflows, and webhook-driven architectures.
        </p>
        <p>
          Beyond backend development, I collaborate with frontend teams using{' '}
          <a
            href="https://react.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal hover:text-teal-light transition-colors duration-200 link-underline"
          >
            React
          </a>{' '}
          and{' '}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal hover:text-teal-light transition-colors duration-200 link-underline"
          >
            Next.js
          </a>{' '}
          to ensure seamless integration between user interfaces and backend systems.
        </p>
        <p>
          Outside of work, I focus on refining system design patterns, exploring scalable 
          architectures, and continuously improving engineering practices.
        </p>
      </div>
    </section>
  );
}
