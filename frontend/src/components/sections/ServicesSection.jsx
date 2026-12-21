import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { Briefcase, Cpu, Code, Globe, Server, Database, Zap, Shield, Wifi, Bluetooth, HardDrive, Settings, Layers } from 'lucide-react';
import { GlassCard, GlassButton, GlassBadge } from '../ui/GlassCard';
import { publicApi } from '../../services/api';
import SectionBackdrop from '../ui/SectionBackdrop';

const fallbackServices = [
  {
    id: '1',
    title: 'Custom Firmware Development',
    description: 'Bare-metal to RTOS firmware for microcontrollers. Optimized for performance, power efficiency, and reliability.',
    domain: 'Embedded',
    tech_stack: ['C/C++', 'Rust', 'FreeRTOS', 'Zephyr'],
    availability: true,
    price: 'From $2,500',
    icon: Cpu,
    features: ['Bootloader & OTA', 'Power Optimization', 'Security Hardening', 'CI/CD Pipeline'],
    timeline: '4-8 weeks'
  },
  {
    id: '2',
    title: 'IoT System Architecture',
    description: 'End-to-end IoT solutions from sensor to cloud. Device provisioning, data pipelines, and scalable backends.',
    domain: 'IoT',
    tech_stack: ['MQTT', 'LoRaWAN', 'AWS IoT', 'Node.js'],
    availability: true,
    price: 'From $5,000',
    icon: Globe,
    features: ['Device Management', 'Real-time Analytics', 'Edge Computing', 'Multi-protocol Gateway'],
    timeline: '6-12 weeks'
  },
  {
    id: '3',
    title: 'PCB Design & Hardware Prototyping',
    description: 'Schematic capture, PCB layout, and prototype bring-up. 2-8 layer boards with signal integrity focus.',
    domain: 'Hardware',
    tech_stack: ['KiCad', 'Altium', 'Eagle', 'JLCPCB'],
    availability: true,
    price: 'From $1,500',
    icon: HardDrive,
    features: ['High-speed Design', 'Power Integrity', 'EMI/EMC Compliance', 'BOM Optimization'],
    timeline: '3-6 weeks'
  },
  {
    id: '4',
    title: 'BLE & Wireless Connectivity',
    description: 'Bluetooth Low Energy, Thread, Matter, and custom RF protocols. Mesh networking and coexistence.',
    domain: 'Wireless',
    tech_stack: ['nRF Connect SDK', 'Zephyr', 'ESP-IDF', 'BlueZ'],
    availability: true,
    price: 'From $3,000',
    icon: Bluetooth,
    features: ['Mesh Networking', 'OTA DFU', 'Coexistence', 'Regulatory Testing'],
    timeline: '4-8 weeks'
  },
  {
    id: '5',
    title: 'IoT Dashboard & Visualization',
    description: 'Real-time monitoring dashboards with device management, alerting, and analytics.',
    domain: 'Software',
    tech_stack: ['React', 'TypeScript', 'TimescaleDB', 'Grafana'],
    availability: true,
    price: 'From $3,500',
    icon: Server,
    features: ['Real-time Charts', 'Device Fleet View', 'Alerting Engine', 'Role-based Access'],
    timeline: '4-6 weeks'
  },
  {
    id: '6',
    title: 'Embedded Security Audit',
    description: 'Security assessment for embedded devices. Threat modeling, penetration testing, and hardening.',
    domain: 'Security',
    tech_stack: ['ARM TrustZone', 'Secure Boot', 'mbedTLS', 'PSA'],
    availability: true,
    price: 'From $4,000',
    icon: Shield,
    features: ['Threat Modeling', 'Side-channel Analysis', 'Fuzzing', 'Compliance (IEC 62443)'],
    timeline: '3-5 weeks'
  }
];

const serviceIcons = {
  Embedded: Cpu,
  IoT: Globe,
  Hardware: HardDrive,
  Wireless: Wifi,
  Software: Code,
  Security: Shield
};

export function ServicesSection() {
  const servicesRef = useRef(null);
  const isInView = useInView(servicesRef, { once: true, margin: '-100px' });
  const [services, setServices] = useState([]);
  const [filter, setFilter] = useState('all');
  const [expandedService, setExpandedService] = useState(null);

  React.useEffect(() => {
    publicApi.getServices()
      .then(res => setServices(res.data.data || []))
      .catch(() => setServices([]));
  }, []);

  React.useEffect(() => {
    if (isInView) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.service-card', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
      }, servicesRef.current);
      return () => ctx.revert();
    }
  }, [isInView, servicesRef]);

  const displayServices = services.length > 0 ? services : fallbackServices;
  const domains = ['all', ...new Set(displayServices.map(s => s.domain).filter(Boolean))];
  const filteredServices = filter === 'all' ? displayServices : displayServices.filter(s => s.domain === filter);

  return (
    <section id="services" data-reveal="right" className="portfolio-section section-services py-24 lg:py-32 relative" ref={servicesRef}>
      <SectionBackdrop src="/backgrounds/HD_cover-1600.jpg" srcSet="/backgrounds/HD_cover-800.jpg 800w, /backgrounds/HD_cover-1600.jpg 1600w" className="backdrop-services" />
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-emerald/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="section-heading section-heading-split section-heading-services mb-12 lg:mb-16">
          <motion.span className="badge badge-cyan inline-block mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Briefcase className="w-3 h-3 mr-1" aria-hidden="true" />
            Services
          </motion.span>
          <motion.h2 className="section-title text-gradient-primary font-display" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Freelance Services
          </motion.h2>
          <motion.p className="section-subtitle mx-auto max-w-3xl mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Professional embedded systems and IoT development services. From concept to production — I deliver production-ready solutions.
          </motion.p>

        </div>

        <div className="services-browser">
          {/* Left category rail */}
          <motion.div className="service-filter-rail glass" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.12 }}>
            <div className="service-filter-list" role="tablist" aria-orientation="vertical" aria-label="Service categories">
              {domains.map(domain => {
                const Icon = serviceIcons[domain] || Briefcase;
                return (
                  <motion.button
                    key={domain}
                    onClick={() => { setFilter(domain); setExpandedService(null); }}
                    role="tab"
                    aria-selected={filter === domain}
                    className={`service-filter-button ${filter === domain ? 'is-active' : ''}`}
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.98 }}
                    layout
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    {domain === 'all' ? 'All' : domain}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

        {/* Services Grid */}
        <div className="services-browser-results">
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="tabpanel"
            aria-label={`${filter} services`}
          >
            {filteredServices.length === 0 ? (
              <div className="col-span-full text-center py-16 glass rounded-2xl">
                <Briefcase className="w-16 h-16 mx-auto text-text-muted mb-4" aria-hidden="true" />
                <p className="text-text-secondary">No services found in this category</p>
                <button
                  onClick={() => setFilter('all')}
                  className="btn-ghost mt-4"
                >
                  Show All Services
                </button>
              </div>
            ) : (
              filteredServices.map((service, i) => {
                const isExpanded = expandedService === (service.id || i);

                return (
                  <motion.div
                    key={service.id || i}
                    className="service-card relative"
                    custom={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    layout
                  >
                    <GlassCard className={`h-full flex flex-col ${isExpanded ? 'ring-2 ring-neon-cyan/50' : ''}`} hover>
                      {/* Text-only header keeps badges readable at narrow widths. */}
                      <div className="service-card-badges">
                          <GlassBadge variant="cyan" className="text-xs">{service.domain}</GlassBadge>
                          {service.availability && (
                            <GlassBadge variant="emerald" className="text-xs">Available</GlassBadge>
                          )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-neon-cyan transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-text-secondary text-sm mb-4 flex-1 leading-relaxed">
                          {service.description}
                        </p>

                        {/* Features */}
                        {service.features && service.features.length > 0 && (
                          <div className="mb-4 space-y-2">
                            {service.features.slice(0, 4).map((feature, fIndex) => (
                              <motion.div
                                key={feature}
                                className="flex items-center gap-2 text-text-secondary text-sm"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + fIndex * 0.05 }}
                              >
                                <span>{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        )}

                        {/* Tech Stack */}
                        {service.tech_stack && service.tech_stack.length > 0 && (
                          <div className="mb-4">
                            <div className="flex flex-wrap gap-2">
                              {service.tech_stack.slice(0, 5).map((tech, tIndex) => (
                                <span key={tIndex} className="px-2.5 py-1 text-xs font-mono text-text-muted bg-bg-elevated/50 border border-border-subtle rounded hover:border-neon-cyan/50 hover:text-neon-cyan transition-all">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="service-card-footer flex flex-col items-stretch gap-3 pt-4 border-t border-border-subtle">
                        <div className="service-card-meta flex items-center gap-4 text-sm">
                          <span className="service-meta-item service-timeline text-text-secondary">
                            <span className="font-mono text-text-primary">{service.timeline || '4-8 weeks'}</span>
                          </span>
                          {service.price && (
                            <span className="service-meta-item service-price text-neon-cyan font-mono font-semibold">
                              {service.price}
                            </span>
                          )}
                        </div>

                        <motion.button
                          onClick={() => setExpandedService(isExpanded ? null : (service.id || i))}
                          className="service-detail-button btn-secondary text-sm px-5 py-2 flex-shrink-0"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? 'Hide Details' : 'View Details'}
                        </motion.button>
                      </div>
                    </GlassCard>

                    {/* Expanded Details */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          className="mt-4 glass-strong rounded-2xl p-6 animate-slide-up"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div>
                              <h4 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
                                <Settings className="w-4 h-4 text-neon-cyan" aria-hidden="true" />
                                What's Included
                              </h4>
                              <ul className="space-y-2">
                                {service.features?.map((feature, fIndex) => (
                                  <li key={fIndex} className="flex items-start gap-2 text-text-secondary text-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-neon-emerald mt-1.5 flex-shrink-0" aria-hidden="true" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-neon-amber" aria-hidden="true" />
                                Deliverables
                              </h4>
                              <ul className="space-y-2">
                                <li className="flex items-start gap-2 text-text-secondary text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-neon-emerald mt-1.5 flex-shrink-0" aria-hidden="true" />
                                  <span>Source code with documentation</span>
                                </li>
                                <li className="flex items-start gap-2 text-text-secondary text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-neon-emerald mt-1.5 flex-shrink-0" aria-hidden="true" />
                                  <span>Build scripts & CI/CD config</span>
                                </li>
                                <li className="flex items-start gap-2 text-text-secondary text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-neon-emerald mt-1.5 flex-shrink-0" aria-hidden="true" />
                                  <span>Test reports & coverage</span>
                                </li>
                                <li className="flex items-start gap-2 text-text-secondary text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-neon-emerald mt-1.5 flex-shrink-0" aria-hidden="true" />
                                  <span>Deployment guide & support</span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          <GlassButton
                            variant="primary"
                            className="w-full sm:w-auto"
                            onClick={() => window.location.href = '#contact'}
                          >
                            <span className="flex items-center gap-2">Start a Project</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                          </GlassButton>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}
          </motion.div>
        </AnimatePresence>
        </div>
        </div>

        {/* CTA */}
        <motion.div className="text-center mt-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <GlassCard className="max-w-3xl mx-auto p-8 lg:p-12 glass-strong relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-emerald/5" />
            <div className="relative z-10 text-center">
              <h3 className="text-2xl lg:text-3xl font-bold text-text-primary mb-4 font-display">Ready to Start Your Project?</h3>
              <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                Let's discuss your requirements and build something amazing together. Free initial consultation included.
              </p>
              <GlassButton
                variant="primary"
                size="lg"
                className="magnetic"
                onClick={() => window.location.href = '#contact'}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center gap-2">Get a Free Quote</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </GlassButton>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
