import React, { useState, useEffect } from 'react';
import { Button } from '../ui';
import {
  Menu,
  X,
  ChevronDown,
  Rocket,
  BarChart3,
  Shield,
  Users,
} from 'lucide-react';

const navLinks = [
  {
    label: 'Products',
    hasDropdown: true,
    items: [
      { label: 'Analytics', icon: BarChart3, description: 'Real-time insights' },
      { label: 'Security', icon: Shield, description: 'Enterprise-grade' },
      { label: 'Collaboration', icon: Users, description: 'Team workflows' },
    ],
  },
  { label: 'Pricing' },
  { label: 'Resources' },
  { label: 'About' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-neutral-100'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav className="container-custom" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group" aria-label="Orbit Home">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center transition-transform group-hover:scale-105">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="text-h4 font-heading font-bold text-dark">Orbit</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1" role="menubar">
            {navLinks.map((link) => (
              <li
                key={link.label}
                className="relative"
                role="none"
                onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={`flex items-center gap-1 px-4 py-2 text-caption font-medium transition-colors rounded-lg ${
                    isScrolled
                      ? 'text-neutral-600 hover:text-dark hover:bg-neutral-50'
                      : 'text-dark/80 hover:text-dark hover:bg-white/10'
                  }`}
                  aria-haspopup={link.hasDropdown}
                  aria-expanded={activeDropdown === link.label}
                  role="menuitem"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        activeDropdown === link.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Dropdown */}
                {link.hasDropdown && activeDropdown === link.label && (
                  <div
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-large border border-neutral-100 p-4 animate-fade-in"
                    role="menu"
                  >
                    {link.items.map((item) => (
                      <a
                        key={item.label}
                        href="#"
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors group"
                        role="menuitem"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                          <item.icon className="w-5 h-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-caption font-semibold text-dark">{item.label}</p>
                          <p className="text-caption-sm text-neutral-500">{item.description}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button variant="primary" size="sm">
              Get Started Free
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? (
              <X className="w-6 h-6 text-dark" />
            ) : (
              <Menu className="w-6 h-6 text-dark" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileOpen && (
          <div className="lg:hidden py-4 border-t border-neutral-100 animate-fade-in">
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href="#"
                    className="block px-4 py-3 text-body font-medium text-neutral-600 hover:text-dark hover:bg-neutral-50 rounded-lg transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="flex flex-col gap-2 px-4 pt-4 border-t border-neutral-100">
                <Button variant="outline" size="md" fullWidth>
                  Sign In
                </Button>
                <Button variant="primary" size="md" fullWidth>
                  Get Started Free
                </Button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
