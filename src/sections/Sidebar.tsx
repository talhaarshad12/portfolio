import { Github, Linkedin, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'writing', label: 'Writing' },
];

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
];

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24 px-6 sm:px-8 lg:pl-16 xl:pl-24 py-8 lg:py-24">
      <div>
        {/* Mobile Header */}
        <div className="flex items-center justify-between lg:block">
          <div>
            {/* Name and Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 mb-1 lg:mb-2">
              Umar Shk.
            </h1>
            <h2 className="text-base sm:text-lg lg:text-xl font-medium text-slate-200 mb-2 lg:mb-4">
              Senior Ruby on Rails Engineer
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-400 max-w-xs sm:max-w-sm leading-relaxed mb-6 lg:mb-12">
              I build scalable, secure, and high-performance SaaS platforms and API-driven web applications.
            </p>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-teal transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Navigation - Desktop always visible, Mobile toggleable */}
        <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block mb-8 lg:mb-0`}>
          <ul className="space-y-3 lg:space-y-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`group flex items-center gap-3 lg:gap-4 text-xs sm:text-sm font-medium uppercase tracking-widest transition-all duration-200 w-full lg:w-auto text-left ${
                    activeSection === item.id
                      ? 'text-teal'
                      : 'text-slate-500 hover:text-teal'
                  }`}
                >
                  <span
                    className={`h-px transition-all duration-200 ${
                      activeSection === item.id
                        ? 'w-12 lg:w-16 bg-teal'
                        : 'w-6 lg:w-8 bg-slate-500 group-hover:w-10 lg:group-hover:w-12 group-hover:bg-teal'
                    }`}
                  />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Social Links */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block mt-6 lg:mt-0`}>
        <ul className="flex items-center gap-4 lg:gap-5">
          {socialLinks.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-slate-400 hover:text-teal transition-all duration-200 hover:scale-110 transform inline-block"
              >
                <social.icon className="w-5 h-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
