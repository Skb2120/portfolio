import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { Briefcase, Cpu, Code, Globe, Server, Database, Zap, Shield, Wifi, HardDrive, Settings, Layers } from 'lucide-react';
import { GlassCard, GlassButton, GlassBadge } from '../ui/GlassCard';
import { publicApi } from '../../services/api';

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
  const { ref: servicesRef, isInView } = useInView({ once: true, margin: '-100px' });
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [expandedService, setExpandedService] = useState(null);

  React.useEffect(() => {
    publicApi.getServices()
      .then(res => setServices(res.data.data || []))
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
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

  if (loading) {
    return (
      <section id="services" className="py-24 lg:py-32 relative" ref={servicesRef}>
        <div className="section-container text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan mx-auto" />
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="py-24 lg:py-32 relative" ref={servicesRef}>
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-emerald/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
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

          {/* Filter Tabs */}
          <motion.div className="flex flex-wrap justify-center gap-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <div className="glass rounded-xl p-1" role="tablist" aria-label="Service categories">
              {domains.map(domain => {
                const Icon = serviceIcons[domain] || Briefcase;
                return (
                  <motion.button
                    key={domain}
                    onClick={() => { setFilter(domain); setExpandedService(null); }}
                    role="tab"
                    aria-selected={filter === domain}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                      filter === domain
                        ? 'bg-gradient-to-r from-neon-cyan to-neon-emerald text-bg-deep shadow-glow-cyan'
                        : 'text-text-secondary hover:text-neon-cyan hover:bg-bg-elevated'
                    }`}
                    whileHover={{ scale: 1.02 }}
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
        </div>

        {/* Services Grid */}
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
                const Icon = service.icon || serviceIcons[service.domain] || Briefcase;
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
                      {/* Header with Icon */}
                      <div className="flex items-start justify-between mb-5">
                        <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center badge-cyan group-hover:border-neon-cyan/50 transition-all">
                          <Icon className="w-7 h-7 text-neon-cyan" aria-hidden="true" />
                        </div>
                        <div className="flex items-center gap-2">
                          <GlassBadge variant="cyan" className="text-xs">{service.domain}</GlassBadge>
                          {service.availability && (
                            <GlassBadge variant="emerald" className="text-xs flex items-center gap-1">
                              <Zap className="w-2.5 h-2.5" aria-hidden="true" />
                              Available
                            </GlassBadge>
                          )}
                        </div>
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
                                <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0" aria-hidden="true" />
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
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-border-subtle">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1 text-text-secondary">
                            <Layers className="w-4 h-4 text-neon-cyan" aria-hidden="true" />
                            <span className="font-mono text-text-primary">{service.timeline || '4-8 weeks'}</span>
                          </span>
                          {service.price && (
                            <span className="flex items-center gap-1 text-neon-cyan font-mono font-semibold">
                              {service.price}
                            </span>
                          )}
                        </div>

                        <motion.button
                          onClick={() => setExpandedService(isExpanded ? null : (service.id || i))}
                          className="btn-secondary text-sm px-5 py-2 flex-shrink-0"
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