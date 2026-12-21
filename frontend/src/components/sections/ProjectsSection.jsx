import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { Cpu, Filter } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { publicApi } from '../../services/api';
import { ProjectCard3D } from '../ui/ProjectCard3D';
import SectionBackdrop from '../ui/SectionBackdrop';

const demoProjects = [
  {
    id: 'demo-environment-monitor',
    image_url: '/projects/environment-monitor.svg',
    title: 'Connected Environment Monitor',
    short_description: 'A sensor node concept for reliable indoor air and climate monitoring.',
    description: 'A demonstration concept combining low-power sensing, on-device filtering, and an MQTT-ready data path for a connected environment dashboard.',
    domain: 'IoT',
    tech_stack: ['ESP32', 'Embedded C', 'Sensors', 'MQTT', 'Low power'],
    featured: true,
    demo: true,
  },
  {
    id: 'demo-lorawan-tracker',
    image_url: '/projects/lorawan-tracker.svg',
    title: 'LoRaWAN Asset Tracker',
    short_description: 'A battery-conscious tracking device concept for remote equipment.',
    description: 'A demonstration build exploring GNSS sampling, deep-sleep scheduling, and LoRaWAN uplinks for periodic location reporting.',
    domain: 'Wireless',
    tech_stack: ['STM32', 'LoRaWAN', 'GNSS', 'FreeRTOS'],
    featured: false,
    demo: true,
  },
  {
    id: 'demo-energy-monitor',
    image_url: '/projects/energy-monitor.svg',
    title: 'Smart Energy Monitor',
    short_description: 'A connected power-monitoring concept with local processing.',
    description: 'A demonstration concept for sampling electrical measurements, calculating useful summaries on-device, and sending telemetry to a monitoring dashboard.',
    domain: 'Embedded',
    tech_stack: ['STM32', 'C/C++', 'Modbus', 'React'],
    featured: false,
    demo: true,
  },
];

export function ProjectsSection() {
  const projectsRef = useRef(null);
  const isInView = useInView(projectsRef, { once: true, margin: '-100px' });
  const [projects, setProjects] = useState(demoProjects);
  const [showingDemoProjects, setShowingDemoProjects] = useState(true);
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  React.useEffect(() => {
    publicApi.getProjects()
      .then(res => {
        const data = Array.isArray(res.data.data) ? res.data.data : [];
        if (data.length) {
          setProjects(data);
          setShowingDemoProjects(false);
        }
      })
      .catch(() => setShowingDemoProjects(true));
  }, []);

  React.useEffect(() => {
    if (isInView) {
      gsap.fromTo('.project-card-wrapper', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
    }
  }, [isInView]);

  const domains = ['all', ...new Set(projects.map(p => p.domain).filter(Boolean))];
  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.domain === filter);

  return (
    <section id="projects" data-reveal="zoom" className="portfolio-section section-projects py-24 lg:py-32 relative" ref={projectsRef}>
      <SectionBackdrop src="/backgrounds/HDdesign-1600.jpg" srcSet="/backgrounds/HDdesign-800.jpg 800w, /backgrounds/HDdesign-1600.jpg 1600w" className="backdrop-projects" />
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="section-heading section-heading-split section-heading-projects mb-12 lg:mb-16">
          <motion.span className="badge badge-cyan inline-block mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Filter className="w-3 h-3 mr-1" aria-hidden="true" />
            Portfolio Projects
          </motion.span>
          <motion.h2 className="section-title text-gradient-primary font-display" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Projects
          </motion.h2>
          <motion.p className="section-subtitle mx-auto mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Embedded systems and IoT projects showcasing hardware design, firmware development, and intelligent hardware solutions.
          </motion.p>

         
          {/* Filter Tabs & View Toggle */}
          <motion.div className="flex flex-wrap items-center justify-center gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <div className="flex flex-wrap justify-center gap-2 glass rounded-xl p-1" role="tablist" aria-label="Project categories">
              {domains.map(domain => (
                <motion.button
                  key={domain}
                  onClick={() => setFilter(domain)}
                  role="tab"
                  aria-selected={filter === domain}
                  aria-controls={`panel-${domain}`}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    filter === domain
                      ? 'bg-gradient-to-r from-neon-cyan to-neon-emerald text-bg-deep shadow-glow-cyan'
                      : 'text-text-secondary hover:text-neon-cyan hover:bg-bg-elevated'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  layout
                >
                  {domain === 'all' ? 'All' : domain}
                </motion.button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-1 glass rounded-lg p-1" role="group" aria-label="View mode">
              {['grid', 'list'].map(mode => (
                <motion.button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`p-2 rounded transition-all duration-200 ${
                    viewMode === mode
                      ? 'bg-neon-cyan/20 text-neon-cyan'
                      : 'text-text-muted hover:text-text-secondary'
                  }`}
                  aria-label={mode === 'grid' ? 'Grid view' : 'List view'}
                  whileTap={{ scale: 0.9 }}
                >
                  {mode === 'grid' ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={viewMode}
            className={`project-cards-container ${
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'
                : 'space-y-4'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="tabpanel"
            id={`panel-${filter}`}
            aria-label={`${filter} projects`}
          >
            {filteredProjects.length === 0 ? (
              <div className={`${viewMode === 'grid' ? 'col-span-full' : ''} text-center py-16 glass rounded-2xl`}>
                <Cpu className="w-16 h-16 mx-auto text-text-muted mb-4" aria-hidden="true" />
                <p className="text-text-secondary">No projects found in this category</p>
                <button
                  onClick={() => setFilter('all')}
                  className="btn-ghost mt-4"
                >
                  Show All Projects
                </button>
              </div>
            ) : (
              filteredProjects.map((project, i) => (
                <motion.div
                  key={project.id || i}
                  className="project-card-wrapper"
                  custom={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <ProjectCard3D project={project} index={i} />
                </motion.div>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* Load More / CTA */}
        {projects.length > 0 && (
          <motion.div className="text-center mt-12 lg:mt-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <motion.button
              className="btn-primary group"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.open('https://github.com', '_blank')}
            >
              <span className="flex items-center gap-2">View More on GitHub</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
