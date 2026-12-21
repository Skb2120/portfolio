import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MousePointer, Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { PCBMotherboardScene } from '../3d/PCBMotherboard';
import { GlassButton } from '../ui/GlassCard';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { ref: scrollRef, isInView: heroInView } = useInView({ once: true, margin: '-100px' });
  const heroContentRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Entrance animations
  useEffect(() => {
    if (heroInView) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo('.hero-badge', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
        .fromTo('.hero-title-line', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, '-=0.4')
        .fromTo('.hero-subtitle', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.5')
        .fromTo('.hero-description', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.4')
        .fromTo('.hero-buttons', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, '-=0.3')
        .fromTo('.hero-social', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, '-=0.3')
        .fromTo('.hero-scroll', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.2')
        .fromTo('.hero-3d-container', { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.8');

      setIsLoaded(true);
    }
  }, [heroInView]);

  // Scroll-triggered parallax for 3D scene
  useEffect(() => {
    if (!scrollRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to('.hero-3d-layer-1', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        }
      });

      gsap.to('.hero-3d-layer-2', {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        }
      });

      gsap.to('.hero-3d-layer-3', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        }
      });

      // Fade out hero content on scroll
      gsap.to('.hero-content', {
        opacity: 0,
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'center top',
          end: 'bottom top',
          scrub: 1,
        }
      });
    }, scrollRef.current);

    return () => ctx.revert();
  }, [scrollRef]);

  // Mouse parallax for floating elements
  useEffect(() => {
    if (!heroContentRef.current) return;

    const x = gsap.quickTo('.parallax-element', 'x', { duration: 1, ease: 'power3.out' });
    const y = gsap.quickTo('.parallax-element', 'y', { duration: 1, ease: 'power3.out' });

    const animate = () => {
      x(mousePosition.x * 20);
      y(mousePosition.y * 20);
      requestAnimationFrame(animate);
    };
    animate();
  }, [mousePosition]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" ref={scrollRef}>
      {/* Deep Background */}
      <div className="absolute inset-0 bg-bg-deep" />

      {/* Radial Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-neon-cyan/5 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-neon-emerald/5 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-neon-magenta/3 rounded-full blur-3xl animate-float-slow" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,229,255,0.5)_1px,transparent_0)] bg-[size:40px_40px]" />
      </div>

      {/* Scan Lines */}
      <div className="absolute inset-0 scan-lines pointer-events-none -z-10" aria-hidden="true" />

      {/* 3D Scene Background */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="relative w-full max-w-5xl aspect-[4/3] md:aspect-[16/9]">
          {/* Glow Layers Behind 3D */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-emerald/5 rounded-3xl blur-3xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 via-transparent to-neon-magenta/5 rounded-3xl blur-2xl opacity-50 animate-float-slow" />
          </div>

          {/* 3D Container with Parallax Layers */}
          <div className="relative z-10 w-full h-full hero-3d-container" style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}>
            <div className="hero-3d-layer-1 absolute inset-0 -z-10" style={{ transform: 'translateZ(-100px) scale(1.2)' }}>
              <div className="w-full h-full bg-gradient-to-br from-neon-cyan/10 to-neon-emerald/10 rounded-2xl blur-2xl" />
            </div>
            <div className="hero-3d-layer-2 absolute inset-0 -z-10" style={{ transform: 'translateZ(-50px) scale(1.1)' }}>
              <div className="w-full h-full glass border border-border-accent rounded-2xl" />
            </div>
            <div className="hero-3d-layer-3 relative z-10 w-full h-full rounded-2xl overflow-hidden glass border border-border-subtle">
              <PCBMotherboardScene />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none -z-10" aria-hidden="true">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-neon-cyan/50"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 section-container py-20 lg:py-28" ref={heroContentRef}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="hero-content relative z-20">
            {/* Badge */}
            <motion.div
              className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-border-accent mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-neon-emerald"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <span className="text-sm font-medium text-neon-cyan">Available for freelance work</span>
              <motion.span
                className="px-2 py-0.5 text-xs font-mono text-neon-emerald bg-neon-emerald/10 rounded"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                OPEN
              </motion.span>
            </motion.div>

            {/* Title */}
            <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6 font-display">
              <span className="hero-title-line block text-text-primary">Engineering</span>
              <span className="hero-title-line block text-gradient-primary">Intelligent Hardware</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p className="hero-subtitle text-xl md:text-2xl lg:text-3xl text-text-secondary mb-6 font-medium">
              Connecting the Future.
            </motion.p>

            {/* Description */}
            <motion.p className="hero-description text-lg md:text-xl text-text-muted max-w-xl mb-10 leading-relaxed">
              Embedded Systems &amp; IoT Engineer crafting intelligent hardware solutions.
              From microcontroller firmware to complete IoT ecosystems, I build the bridge
              between physical devices and digital intelligence.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div className="hero-buttons flex flex-wrap gap-4 mb-12">
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="btn-primary group relative overflow-hidden"
                whileHover={{ y: -3, x: 4 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="relative flex items-center gap-2">View Projects</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                <span className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-emerald opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </motion.button>
              <GlassButton
                onClick={() => scrollToSection('contact')}
                variant="secondary"
                size="lg"
                className="magnetic"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                Hire Me
              </GlassButton>
              <GlassButton
                onClick={() => scrollToSection('contact')}
                variant="ghost"
                size="lg"
                className="magnetic"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                Contact
              </GlassButton>
            </motion.div>

            {/* Social Links */}
            <motion.div className="hero-social flex items-center gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-neon-cyan transition-all duration-300 group"
                aria-label="GitHub"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github className="w-6 h-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-neon-emerald transition-all duration-300 group"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin className="w-6 h-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="mailto:contact@skb.dev"
                className="text-text-muted hover:text-neon-magenta transition-all duration-300 group"
                aria-label="Email"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail className="w-6 h-6" />
                <span className="sr-only">Email</span>
              </a>
            </motion.div>

            {/* Tech Stack Preview */}
            <motion.div className="mt-16 flex flex-wrap items-center gap-3 opacity-60">
              <span className="text-text-muted text-sm font-mono">Tech Stack:</span>
              {['C/C++', 'Rust', 'Python', 'FreeRTOS', 'Zephyr', 'MQTT', 'LoRaWAN', 'BLE'].map((tech, i) => (
                <motion.span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono text-text-secondary bg-bg-elevated/50 border border-border-subtle rounded hover:border-neon-cyan/50 hover:text-neon-cyan transition-all"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + i * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Right: 3D Interactive */}
          <div className="relative hero-3d" ref={scrollRef}>
            <div className="aspect-[4/3] md:aspect-[16/9] relative parallax-element">
              {/* Ambient Glow */}
              <div className="absolute -inset-4 bg-gradient-to-br from-neon-cyan/10 via-transparent to-neon-emerald/10 rounded-3xl blur-3xl" />
              <div className="absolute -inset-8 bg-gradient-to-r from-neon-cyan/5 via-transparent to-neon-magenta/5 rounded-3xl blur-3xl opacity-50 animate-float-slow" />

              {/* 3D Card */}
              <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden glass border border-border-subtle group"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
                  const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
                  e.currentTarget.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
                }}
                style={{ transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
              >
                <PCBMotherboardScene />
              </div>
            </div>

            {/* Stats */}
            <motion.div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-8 md:gap-16 px-4">
              {[
                { value: '50+', label: 'Projects Delivered' },
                { value: '5+', label: 'Years Experience' },
                { value: '15+', label: 'Technologies' },
                { value: '100%', label: 'Client Satisfaction' }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + i * 0.1, duration: 0.5 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-gradient-primary font-display mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-text-muted font-medium">{stat.label}</div>
                  <motion.div
                    className="w-full h-0.5 bg-gradient-to-r from-neon-cyan to-neon-emerald mt-2 origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.6 + i * 0.1, type: 'spring', stiffness: 300 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          onClick={() => scrollToSection('about')}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.95 }}
          role="button"
          tabIndex={0}
          onKeyPress={(e) => e.key === 'Enter' && scrollToSection('about')}
          aria-label="Scroll to about section"
        >
          <motion.div
            className="w-10 h-10 rounded-full glass border border-border-accent flex items-center justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <MousePointer className="w-5 h-5 text-neon-cyan" />
          </motion.div>
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Explore</span>
        </motion.div>
      </div>
    </section>
  );
}