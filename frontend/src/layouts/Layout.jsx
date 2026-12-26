import React, { useState, useEffect, useRef } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, Cpu, ArrowUpRight } from 'lucide-react';

const links = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Services', 'services'],
  ['Contact', 'contact']
];
const sectionAnchors = links.map(([, target]) => target);

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const scrollRequestRef = useRef(0);
  const scrollObserverRef = useRef(null);
  const scrollObserverTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'services', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.dataset.sectionAnchor || entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((id) => {
      const el = document.querySelector(`[data-section-anchor="${id}"]`) || document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const sections = document.querySelectorAll('main section[data-reveal]:not([data-reveal="hero"])');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, { rootMargin: '-10% 0px -12% 0px', threshold: 0.05 });
    sections.forEach((section) => { section.classList.add('reveal-pending'); observer.observe(section); });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const anchor = document.querySelector(`[data-section-anchor="${id}"]`) || document.getElementById(id);
    if (!anchor) return;

    const requestId = ++scrollRequestRef.current;
    const targetIndex = sectionAnchors.indexOf(id);
    if (scrollObserverRef.current) scrollObserverRef.current.disconnect();
    window.clearTimeout(scrollObserverTimeoutRef.current);
    setIsMenuOpen(false);

    const scroll = () => {
      if (requestId !== scrollRequestRef.current || !anchor.isConnected) return;
      (document.getElementById(id) || anchor).scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    requestAnimationFrame(scroll);

    if (targetIndex < 0) return;

    if (typeof ResizeObserver === 'undefined') {
      window.setTimeout(scroll, 700);
      return;
    }

    let alignFrame = null;
    const observer = new ResizeObserver(() => {
      if (requestId !== scrollRequestRef.current || alignFrame !== null) return;
      alignFrame = requestAnimationFrame(() => {
        alignFrame = null;
        scroll();
      });
    });
    sectionAnchors.slice(0, targetIndex + 1).forEach((sectionId) => {
      const sectionAnchor = document.querySelector(`[data-section-anchor="${sectionId}"]`);
      if (sectionAnchor) observer.observe(sectionAnchor);
    });
    scrollObserverRef.current = observer;
    scrollObserverTimeoutRef.current = window.setTimeout(() => {
      observer.disconnect();
      if (scrollObserverRef.current === observer) scrollObserverRef.current = null;
    }, 10000);
  };

  return (
    <div className="min-h-screen bg-bg-deep text-white relative">
      {/* Ambient Background Glow */}
      <div className="portfolio-ambient fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-neon-cyan/10 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-emerald/10 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-magenta/5 rounded-full blur-3xl animate-float-slow" />
      </div>

      {/* Scan Lines Overlay */}
      <div className="fixed inset-0 -z-10 scan-lines pointer-events-none" aria-hidden="true" />

      {/* Navigation */}
      <header className={`portfolio-nav fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="section-container flex h-16 lg:h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl lg:text-2xl font-bold text-gradient-primary font-display" aria-label="SKB home">
            <Cpu className="w-7 h-7 lg:w-8 lg:h-8 text-neon-cyan" aria-hidden="true" />
            <span>SKB</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            <div className="flex items-center gap-6">
              {links.map(([label, target]) => (
                <motion.button
                  key={target}
                  onClick={() => scrollToSection(target)}
                  className={`relative px-2 py-1 text-sm font-medium transition-all duration-200 ${
                    activeSection === target
                      ? 'text-neon-cyan'
                      : 'text-text-secondary hover:text-neon-cyan'
                  }`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-current={activeSection === target ? 'page' : undefined}
                >
                  {label}
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-neon-cyan to-neon-emerald origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: activeSection === target ? 1 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              ))}
            </div>
            <motion.button onClick={() => scrollToSection('contact')} className="nav-cta" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              Let’s talk <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden p-2 glass rounded-lg text-text-secondary hover:text-neon-cyan transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-menu"
              className="lg:hidden absolute top-full left-0 right-0 bg-bg-base/95 backdrop-blur-xl border-b border-border-subtle py-6"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="section-container flex flex-col gap-4">
                {links.map(([label, target]) => (
                  <motion.button
                    key={target}
                    onClick={() => scrollToSection(target)}
                    className={`text-left px-4 py-3 rounded-lg text-base font-medium transition-all ${
                      activeSection === target
                        ? 'bg-neon-cyan/10 text-neon-cyan border-l-4 border-neon-cyan'
                        : 'text-text-secondary hover:text-neon-cyan hover:bg-bg-elevated'
                    }`}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    layout
                  >
                    {label}
                  </motion.button>
                ))}
                <Link
                  to="/admin/login"
                  className="btn-secondary text-center mt-2"
                >
                  Admin Panel
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="pt-16 lg:pt-20" id="main-content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="relative border-t border-border-subtle py-8 lg:py-12">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Brand */}
            <div>
              <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gradient-primary font-display" aria-label="SKB home">
                <Cpu className="w-7 h-7 text-neon-cyan" aria-hidden="true" />
                <span>SKB</span>
              </Link>
              <p className="mt-4 text-text-secondary text-sm max-w-xs">
                Embedded Systems & IoT Engineer crafting intelligent hardware solutions.
                Building the bridge between physical devices and digital intelligence.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                   className="text-text-muted hover:text-neon-cyan transition-colors"
                   aria-label="GitHub">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                   className="text-text-muted hover:text-neon-cyan transition-colors"
                   aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:contact@skb.dev"
                   className="text-text-muted hover:text-neon-cyan transition-colors"
                   aria-label="Email">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <nav aria-label="Quick links">
              <h3 className="font-semibold text-text-primary mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {links.map(([label, target]) => (
                  <li key={target}>
                    <button
                      onClick={() => scrollToSection(target)}
                      className="text-text-secondary hover:text-neon-cyan transition-colors text-sm flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-neon-cyan/30" aria-hidden="true" />
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold text-text-primary mb-4">Get In Touch</h3>
              <address className="text-text-secondary text-sm not-italic space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-neon-cyan" aria-hidden="true" />
                  <a href="mailto:contact@skb.dev" className="hover:text-neon-cyan transition-colors">contact@skb.dev</a>
                </div>
                <div className="flex items-center gap-3">
                  <Cpu className="w-4 h-4 text-neon-emerald" aria-hidden="true" />
                  <span>Available for freelance</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4" aria-hidden="true">🌍</span>
                  <span>Remote / Worldwide</span>
                </div>
              </address>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 lg:mt-12 pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-text-muted text-sm">
              © {new Date().getFullYear()} Sarathkumar Balaji. All rights reserved.
            </p>
            <p className="text-text-muted text-sm font-mono">
              Built with React, Three.js & GSAP
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-neon-cyan to-neon-emerald z-50 origin-left"
        style={{
          transform: `scaleX(${scrolled ? Math.min(window.scrollY / (document.body.scrollHeight - window.innerHeight), 1) : 0})`,
          transformOrigin: 'left center'
        }}
        aria-hidden="true"
      />
    </div>
  );
}
