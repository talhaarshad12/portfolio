import { useEffect, useRef, useState } from 'react';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className={`pt-8 sm:pt-12 border-t border-slate-800/50 transition-all duration-500 ease-smooth ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md">
        Built with a focus on performance, clarity, and long-term scalability.
      </p>
      
      <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2 text-xs sm:text-sm text-slate-600">
        <span>© {new Date().getFullYear()}</span>
        <span className="hidden sm:inline">·</span>
        <span>Umar Shk.</span>
        <span className="hidden sm:inline">·</span>
        <span className="sm:ml-auto">
          Loosely designed in{' '}
          <a href="https://figma.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-teal transition-colors">
            Figma
          </a>
          {' '}and coded in{' '}
          <a href="https://code.visualstudio.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-teal transition-colors">
            Visual Studio Code
          </a>
        </span>
      </div>
    </footer>
  );
}
