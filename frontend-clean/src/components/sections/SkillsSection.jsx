import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { Code, Cpu, Briefcase, Database, Globe, Server, Zap, Shield, Wifi, Bluetooth, HardDrive, Terminal } from 'lucide-react';
import { GlassCard, GlassBadge } from '../ui/GlassCard';
import { publicApi } from '../../services/api';

// Fallback skill categories if API fails
const fallbackSkillCategories = [
  {
    category: 'Embedded & Firmware',
    icon: Cpu,
    color: 'cyan',
    skills: [
      { name: 'C/C++', level: 95 },
      { name: 'Embedded C', level: 95 },
      { name: 'Rust (Embedded)', level: 80 },
      { name: 'FreeRTOS', level: 90 },
      { name: 'Zephyr RTOS', level: 75 },
      { name: 'Bare Metal Programming', level: 85 },
      { name: 'Firmware Architecture', level: 90 },
      { name: 'Bootloaders & OTA', level: 85 },
      { name: 'CAN Bus / LIN', level: 80 },
      { name: 'Sensor Fusion', level: 85 }
    ]
  },
  {
    category: 'Microcontrollers & SoCs',
    icon: HardDrive,
    color: 'emerald',
    skills: [
      { name: 'ESP32 / ESP32-S3', level: 95 },
      { name: 'ESP8266', level: 90 },
      { name: 'STM32 (Cortex-M)', level: 90 },
      { name: 'Nordic nRF52/nRF53', level: 80 },
      { name: 'TI MSP430 / CC13xx', level: 75 },
      { name: 'RP2040 / RP2350', level: 85 },
      { name: 'AVR / ATmega', level: 80 },
      { name: 'NXP i.MX RT', level: 70 }
    ]
  },
  {
    category: 'Connectivity & Protocols',
    icon: Wifi,
    color: 'amber',
    skills: [
      { name: 'MQTT / MQTT-SN', level: 95 },
      { name: 'LoRaWAN', level: 90 },
      { name: 'BLE 5.0 / 5.2 / 5.3', level: 85 },
      { name: 'Wi-Fi 6 / 6E (802.11ax)', level: 80 },
      { name: 'Thread / Matter', level: 75 },
      { name: 'Zigbee / 802.15.4', level: 75 },
      { name: 'HTTP/REST & WebSockets', level: 90 },
      { name: 'CoAP / LwM2M', level: 70 },
      { name: 'Modbus RTU/TCP', level: 80 },
      { name: 'Ethernet / TCP-IP Stack', level: 85 }
    ]
  },
  {
    category: 'Hardware Design & Tools',
    icon: Code,
    color: 'magenta',
    skills: [
      { name: 'PCB Design (KiCad)', level: 90 },
      { name: 'Schematic Capture', level: 95 },
      { name: 'Altium Designer', level: 75 },
      { name: 'Eagle / Fusion 360', level: 80 },
      { name: 'Signal Integrity Analysis', level: 75 },
      { name: 'Power Supply Design', level: 85 },
      { name: 'EMI/EMC Mitigation', level: 70 },
      { name: 'DFM / DFA / DFT', level: 75 },
      { name: 'BOM Management', level: 90 },
      { name: 'JLCPCB / PCBWay Manufacturing', level: 85 }
    ]
  },
  {
    category: 'Cloud & Backend',
    icon: Server,
    color: 'cyan',
    skills: [
      { name: 'AWS IoT Core / Greengrass', level: 75 },
      { name: 'Azure IoT Hub / DPS', level: 70 },
      { name: 'Google Cloud IoT', level: 65 },
      { name: 'Node.js / TypeScript', level: 80 },
      { name: 'Python (FastAPI/Flask)', level: 85 },
      { name: 'PostgreSQL / TimescaleDB', level: 80 },
      { name: 'InfluxDB / Grafana', level: 75 },
      { name: 'Docker / Kubernetes', level: 70 },
      { name: 'CI/CD (GitHub Actions/GitLab)', level: 80 }
    ]
  },
  {
    category: 'Web & Mobile',
    icon: Globe,
    color: 'emerald',
    skills: [
      { name: 'React / Next.js', level: 80 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'React Native / Expo', level: 70 },
      { name: 'Three.js / R3F', level: 75 },
      { name: 'GSAP / Framer Motion', level: 80 },
      { name: 'Electron / Tauri', level: 65 },
      { name: 'WebAssembly (wasm)', level: 60 }
    ]
  }
];

export function SkillsSection() {
  const { ref: skillsRef, isInView } = useInView({ once: true, margin: '-100px' });
  const [skills, setSkills] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(0);

  React.useEffect(() => {
    publicApi.getSkills()
      .then(res => setSkills(res.data.data))
      .catch(() => setSkills(null))
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(() => {
    if (isInView) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.skill-category-card', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
        gsap.fromTo('.skill-tab', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', delay: 0.2 });
      }, skillsRef.current);
      return () => ctx.revert();
    }
  }, [isInView, skillsRef]);

  // Determine which categories to display
  const categories = skills && skills.length > 0 ? skills : fallbackSkillCategories;

  // Normalize API data if needed
  const normalizedCategories = categories.map(cat => ({
    category: cat.category || cat.name,
    icon: cat.icon || Code,
    color: cat.color || 'cyan',
    skills: cat.skills || []
  }));

  const getColorClasses = (color) => {
    const colors = {
      cyan: { badge: 'badge-cyan', glow: 'from-neon-cyan to-neon-emerald', icon: 'text-neon-cyan' },
      emerald: { badge: 'badge-emerald', glow: 'from-neon-emerald to-neon-cyan', icon: 'text-neon-emerald' },
      amber: { badge: 'badge-amber', glow: 'from-neon-amber to-neon-emerald', icon: 'text-neon-amber' },
      magenta: { badge: 'badge-magenta', glow: 'from-neon-magenta to-neon-cyan', icon: 'text-neon-magenta' },
      purple: { badge: 'badge-magenta', glow: 'from-neon-magenta to-neon-cyan', icon: 'text-neon-magenta' },
      blue: { badge: 'badge-cyan', glow: 'from-neon-cyan to-neon-emerald', icon: 'text-neon-cyan' }
    };
    return colors[color] || colors.cyan;
  };

  if (loading) {
    return (
      <section id="skills" className="py-24 lg:py-32 relative" ref={skillsRef}>
        <div className="section-container text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan mx-auto" />
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="py-24 lg:py-32 relative" ref={skillsRef}>
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-neon-emerald/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <motion.span className="badge badge-cyan inline-block mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Zap className="w-3 h-3 mr-1" aria-hidden="true" />
            Technical Skills
          </motion.span>
          <motion.h2 className="section-title text-gradient-primary font-display" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Technical Skills
          </motion.h2>
          <motion.p className="section-subtitle mx-auto max-w-3xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Full-stack embedded expertise — from silicon-level firmware to cloud-connected IoT platforms and modern web interfaces.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="flex flex-wrap justify-center gap-2 glass rounded-xl p-1" role="tablist" aria-label="Skill categories">
            {normalizedCategories.map((cat, i) => {
              const colorClasses = getColorClasses(cat.color);
              const Icon = cat.icon;
              return (
                <motion.button
                  key={cat.category}
                  onClick={() => setActiveCategory(i)}
                  role="tab"
                  aria-selected={activeCategory === i}
                  aria-controls={`skills-panel-${i}`}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    activeCategory === i
                      ? `bg-gradient-to-r ${colorClasses.glow} text-bg-deep shadow-[0_0_20px_rgba(0,229,255,0.3)]`
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  layout
                >
                  <Icon className={`w-4 h-4 ${colorClasses.icon}`} aria-hidden="true" />
                  {cat.category}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id={`skills-panel-${activeCategory}`}
            role="tabpanel"
            aria-labelledby={`skills-tab-${activeCategory}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {(() => {
              const cat = normalizedCategories[activeCategory];
              const colorClasses = getColorClasses(cat.color);
              const Icon = cat.icon;

              return (
                <>
                  {/* Category Header */}
                  <motion.div className="mb-8 flex items-center gap-4 p-6 glass rounded-2xl group">
                    <div className={`w-16 h-16 rounded-2xl glass flex items-center justify-center badge-${cat.color} group-hover:border-neon-cyan/50 transition-all`}>
                      <Icon className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-text-primary font-display">{cat.category}</h3>
                      <p className="text-text-secondary mt-1">
                        {cat.skills.length} technologies • {cat.skills.reduce((sum, s) => sum + s.level, 0) / cat.skills.length | 0}% average proficiency
                      </p>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                      <GlassBadge variant={cat.color} className="text-sm">
                        {cat.skills.filter(s => s.level >= 90).length} Expert
                      </GlassBadge>
                      <GlassBadge variant={cat.color === 'cyan' ? 'emerald' : cat.color === 'emerald' ? 'amber' : 'cyan'} className="text-sm">
                        {cat.skills.filter(s => s.level >= 75 && s.level < 90).length} Advanced
                      </GlassBadge>
                    </div>
                  </motion.div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cat.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        className="skill-item group relative"
                        custom={skillIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: skillIndex * 0.04, duration: 0.4 }}
                        whileHover={{ y: -2 }}
                      >
                        <GlassCard className="p-4 relative overflow-hidden group-hover:border-neon-cyan/50 transition-all" hover>
                          <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="relative z-10 flex items-start gap-4">
                            {/* Skill Icon */}
                            <div className={`w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 badge-${cat.color} group-hover:border-neon-cyan/50 transition-all`}>
                              <Terminal className="w-5 h-5" aria-hidden="true" />
                            </div>

                            {/* Skill Info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                                <h4 className="font-semibold text-text-primary truncate">{skill.name}</h4>
                                <span className="text-neon-cyan font-mono text-sm font-bold whitespace-nowrap">{skill.level}%</span>
                              </div>
                              {/* Progress Bar */}
                              <div className="h-2 bg-bg-elevated rounded-full overflow-hidden">
                                <motion.div
                                  className={`h-full rounded-full bg-gradient-to-r ${colorClasses.glow}`}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${skill.level}%` }}
                                  transition={{ delay: 0.2 + skillIndex * 0.03, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                                />
                              </div>
                            </div>

                            {/* Level Badge */}
                            <div className="flex-shrink-0 ml-2">
                              {skill.level >= 90 && <GlassBadge variant={cat.color} className="text-xs">Expert</GlassBadge>}
                              {skill.level >= 75 && skill.level < 90 && <GlassBadge variant={cat.color === 'cyan' ? 'emerald' : 'cyan'} className="text-xs">Advanced</GlassBadge>}
                              {skill.level < 75 && <GlassBadge variant="amber" className="text-xs">Intermediate</GlassBadge>}
                            </div>
                          </div>
                        </GlassCard>
                      </motion.div>
                    ))}
                  </div>
                </>
              );
            })()}
          </motion.div>
        </AnimatePresence>

        {/* All Skills Summary */}
        <motion.div className="mt-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h3 className="text-2xl font-bold text-text-primary mb-6 text-center font-display">All Technologies at a Glance</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {normalizedCategories.flatMap(cat => cat.skills).map((skill, i) => (
              <motion.span
                key={`${skill.name}-${i}`}
                className="px-3 py-1 text-sm font-mono text-text-secondary bg-bg-elevated/50 border border-border-subtle rounded-lg hover:border-neon-cyan/50 hover:text-neon-cyan transition-all cursor-default"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.01, duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

