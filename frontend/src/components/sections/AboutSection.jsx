import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { Code, Cpu, Briefcase, Award, Zap, Globe, Shield, Database } from 'lucide-react';
import { GlassCard, GlassBadge } from '../ui/GlassCard';
import SectionBackdrop from '../ui/SectionBackdrop';

const stats = [
  { value: '1+', label: 'Years Experience', icon: Award },
  { value: '4+', label: 'Projects Completed', icon: Code },
  { value: '4+', label: 'Happy Clients', icon: Globe },
  { value: '6+', label: 'Technologies', icon: Cpu }
];

const techCategories = [
  {
    category: 'Embedded & Firmware',
    color: 'cyan',
    skills: [
      { name: 'C/C++', level: 95 },
      { name: 'Embedded C', level: 90 },
     // { name: 'Rust (Embedded)', level: 75 },
      { name: 'FreeRTOS', level: 85 },
      //{ name: 'Zephyr RTOS', level: 70 },
      //{ name: 'Bare Metal', level: 80 }
    ]
  },
  {
    category: 'Microcontrollers',
    color: 'emerald',
    skills: [
      { name: 'ESP32/ESP8266', level: 95 },
      //{ name: 'STM32 (ARM Cortex-M)', level: 85 },
      //{ name: 'Nordic nRF52', level: 75 },
      { name: 'TI MSP430', level: 70 },
      { name: 'AVR/ATmega', level: 80 },
      { name: 'RP2040', level: 85 }
    ]
  },
 
  {
    category: 'Hardware & Design',
    color: 'magenta',
    skills: [
      { name: 'PCB Design (Proteus/EasyEDA)', level: 85 },
      { name: 'Schematic Design', level: 90 },
     
    ]
  }
];

const Project = [
  {
    period: '2025 - 2027',
    role: 'M.E - APPLIED ELECTRONICS',
    company: 'CLG : Prince Shri Venkateshwara Padmavathy Engineering College',
    description: 'Grade : 7.6 / 10.0',
    highlights: ['Turning Academic knowledge into real world Engineering Solutions. With 4+ Projects including  Client project , I am building my freelancing Career in Embedded system , IoT, PCB Design ']
  },

];

export function AboutSection() {
  const aboutScrollRef = useRef(null);
  const aboutInView = useInView(aboutScrollRef, { once: true, margin: '-100px' });

  React.useEffect(() => {
    if (aboutInView) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.stat-card', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
        gsap.fromTo('.tech-category', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.2 });
        gsap.fromTo('.timeline-item', { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out', delay: 0.4 });
      }, aboutScrollRef.current);
      return () => ctx.revert();
    }
  }, [aboutInView, aboutScrollRef]);

  return (
    <section id="about" data-reveal="left" className="portfolio-section section-about py-24 lg:py-32 relative" ref={aboutScrollRef}>
      <SectionBackdrop src="/backgrounds/hero_cover-1600.jpg" srcSet="/backgrounds/hero_cover-800.jpg 800w, /backgrounds/hero_cover-1600.jpg 1600w" className="backdrop-about" />
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="section-heading section-heading-split mb-12 lg:mb-16">
          <motion.span className="badge badge-cyan inline-block mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Zap className="w-3 h-3 mr-1" aria-hidden="true" />
            About Me
          </motion.span>
          <motion.h2 className="section-title text-gradient-primary font-display" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            About Me
          </motion.h2>
          <motion.p className="section-subtitle mx-auto max-w-3xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Passionate Embedded Systems &amp; IoT Engineer with 1+ years of experience crafting intelligent hardware solutions.
            From bare-metal firmware to complete IoT ecosystems — I bridge the gap between physical devices and digital intelligence.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          {stats.map((stat, i) => (
            <GlassCard key={i} className="stat-card p-6 text-center relative overflow-hidden group" hover>
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl glass flex items-center justify-center group-hover:border-neon-cyan/50 transition-all">
                  <stat.icon className="w-7 h-7 text-neon-cyan" aria-hidden="true" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-gradient-primary mb-1 font-display">{stat.value}</div>
                <div className="text-text-secondary text-sm font-medium">{stat.label}</div>
              </div>
            </GlassCard>
          ))}
        </motion.div>

        {/* Tech Stack Categories */}
        <motion.div className="mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div className="text-center mb-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-text-primary mb-3 font-display">Core Expertise</h3>
            <p className="text-text-secondary max-w-2xl mx-auto">Deep expertise across the full embedded stack — from silicon to cloud.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techCategories.map((cat, catIndex) => (
              <GlassCard key={cat.category} className="tech-category p-6 relative overflow-hidden group" hover>
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center badge-${cat.color}`}>
                      {catIndex === 0 && <Cpu className="w-6 h-6" />}
                      {catIndex === 1 && <Code className="w-6 h-6" />}
                      {catIndex === 2 && <Globe className="w-6 h-6" />}
                      {catIndex === 3 && <Shield className="w-6 h-6" />}
                    </div>
                    <h4 className="text-lg font-bold text-text-primary">{cat.category}</h4>
                  </div>

                  {/* Skills with Progress Bars */}
                  <div className="space-y-3">
                    {cat.skills.map((skill, skillIndex) => (
                      <div key={skill.name} className="group/skill">
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-mono text-text-primary">{skill.name}</span>
                          <span className="text-neon-cyan font-mono">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${
                              cat.color === 'cyan' ? 'bg-gradient-to-r from-neon-cyan to-neon-emerald' :
                              cat.color === 'emerald' ? 'bg-gradient-to-r from-neon-emerald to-neon-cyan' :
                              cat.color === 'amber' ? 'bg-gradient-to-r from-neon-amber to-neon-emerald' :
                              'bg-gradient-to-r from-neon-magenta to-neon-cyan'
                            }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ delay: 0.3 + catIndex * 0.1 + skillIndex * 0.05, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div className="relative" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-cyan to-neon-emerald" aria-hidden="true" />

          <div className="pl-20 space-y-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-text-primary mb-8 font-display">Academic</h3>
            {Project.map((exp, i) => (
              <motion.div key={exp.role} className="timeline-item relative group">
                {/* Timeline Dot */}
                <div className="absolute -left-20 top-2 w-4 h-4 rounded-full bg-bg-base border-2 border-neon-cyan z-10 group-hover:border-neon-emerald transition-colors" aria-hidden="true">
                  <div className="absolute inset-1.5 bg-neon-cyan rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <GlassCard className="p-6 hover-enabled" hover>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-3">
                    <div>
                      <span className="badge badge-cyan text-xs mb-2">{exp.period}</span>
                      <h4 className="text-xl font-bold text-text-primary mb-1">{exp.role}</h4>
                      <p className="text-neon-cyan font-medium">{exp.company}</p>
                    </div>
                    <div className="flex gap-2" aria-hidden="true">
                      <Zap className="w-5 h-5 text-neon-cyan/50" />
                    </div>
                  </div>

                  <p className="text-text-secondary mb-4 leading-relaxed">{exp.description}</p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight, hIndex) => (
                      <GlassBadge key={hIndex} variant="emerald" className="text-xs">
                        {highlight}
                      </GlassBadge>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        
        
      </div>
    </section>
  );
}
