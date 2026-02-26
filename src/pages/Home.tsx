import { useEffect, useState, useRef, useCallback } from 'react';
import Sidebar from '../sections/Sidebar';
import About from '../sections/About';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Writing from '../sections/Writing';
import Footer from '../sections/Footer';
import MouseGradient from '../components/MouseGradient';

function Home() {
  const [activeSection, setActiveSection] = useState('about');
  const [isLoaded, setIsLoaded] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Trigger page load animation
    setIsLoaded(true);

    // Intersection Observer for scroll spy
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div 
      className={`min-h-screen bg-navy text-slate-50 transition-opacity duration-600 relative ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Mouse-tracking gradient */}
      <MouseGradient />
      
      <div className="lg:flex lg:justify-between lg:gap-4 relative z-10">
        {/* Fixed Sidebar */}
        <Sidebar 
          activeSection={activeSection} 
          onNavigate={scrollToSection} 
        />

        {/* Main Content */}
        <main 
          ref={mainRef}
          className="lg:w-[52%] lg:py-24 lg:pr-24 px-6 sm:px-8 lg:px-0 py-12"
        >
          <About />
          <Experience />
          <Projects />
          <Writing />
          <Footer />
        </main>
      </div>
    </div>
  );
}

export default Home;
