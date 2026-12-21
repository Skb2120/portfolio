import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import SectionBackdrop from '../ui/SectionBackdrop';

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function goTo(id) {
  const target = document.querySelector(`[data-section-anchor="${id}"]`) || document.getElementById(id);
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const enter = reduceMotion ? {} : { initial: 'hidden', animate: 'visible', variants: reveal };

  return (
    <section id="home" className="portfolio-hero hero-reimagined relative overflow-hidden" aria-labelledby="hero-title">
      <SectionBackdrop
        src="/backgrounds/hardware-1600.jpg"
        srcSet="/backgrounds/hardware-800.jpg 800w, /backgrounds/hardware-1600.jpg 1600w"
        priority
        className="backdrop-hero"
      />
      <div className="hero-reimagined-shade" aria-hidden="true" />
      <div className="hero-blueprint-grid" aria-hidden="true" />

      <div className="section-container hero-reimagined-inner">
        <motion.div className="hero-reimagined-copy" {...enter}>
          <div className="hero-reimagined-kicker">
            <span className="hero-status-dot" />
            <span>Independent engineer</span>
            <i aria-hidden="true" />
            <span>Available for select projects</span>
          </div>

          <p className="hero-reimagined-label">EMBEDDED SYSTEMS&nbsp; / &nbsp;IOT&nbsp; / &nbsp;FIRMWARE</p>
          
          <div className="hero-reimagined-byline">
            <span className="hero-byline-rule" />
            <p><strong>Sarathkumar Balaji</strong><br />Embedded Systems &amp; IoT Engineer</p>
          </div>
          <p className="hero-reimagined-description">
            I design and build reliable connected products, from low-level firmware and PCB bring-up to complete IoT systems.
          </p>

          <div className="hero-reimagined-actions">
            <motion.button
              type="button"
              className="hero-action hero-action-primary"
              onClick={() => goTo('projects')}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: .98 }}
            >View selected work <ArrowRight size={18} aria-hidden="true" /></motion.button>
            <motion.button
              type="button"
              className="hero-action hero-action-secondary"
              onClick={() => goTo('contact')}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: .98 }}
            >Discuss a project <ArrowUpRight size={17} aria-hidden="true" /></motion.button>
          </div>

          <nav className="hero-reimagined-social" aria-label="Social links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="mailto:contact@skb.dev" aria-label="Email"><Mail size={18} /></a>
            <span>LET’S BUILD SOMETHING USEFUL</span>
          </nav>
        </motion.div>

        <div className="hero-image-index" aria-hidden="true">
          <span>HARDWARE / 001</span>
          <span className="hero-image-index-line" />
          <span>IDEA → DEVICE → IMPACT</span>
        </div>

        <div className="hero-reimagined-footer">
          <div className="hero-proof-item"><strong>04<span>+</span></strong><span>Projects delivered</span></div>
          <div className="hero-proof-item"><strong>09<span>+</span></strong><span>Core technologies</span></div>
          <div className="hero-proof-item"><strong>01<span>+</span></strong><span>Years engineering</span></div>
          <button type="button" className="hero-down-link" onClick={() => goTo('about')}>
            <span>Explore portfolio</span><ArrowDown size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
