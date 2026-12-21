import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';

const AboutSection = lazy(() => import('../components/sections/AboutSection').then(module => ({ default: module.AboutSection })));
const SkillsSection = lazy(() => import('../components/sections/SkillsSection').then(module => ({ default: module.SkillsSection })));
const ProjectsSection = lazy(() => import('../components/sections/ProjectsSection').then(module => ({ default: module.ProjectsSection })));
const ServicesSection = lazy(() => import('../components/sections/ServicesSection').then(module => ({ default: module.ServicesSection })));
const ContactSection = lazy(() => import('../components/sections/ContactSection').then(module => ({ default: module.ContactSection })));

function DeferredSection({ id, component: Component, minHeight }) {
  const sectionRef = useRef(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return undefined;
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '650px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div data-section-anchor={id} ref={sectionRef} aria-busy={!nearViewport}>
      {nearViewport ? (
        <Suspense fallback={<div aria-hidden="true" style={{ minHeight }} />}>
          <Component />
        </Suspense>
      ) : <div aria-hidden="true" style={{ minHeight }} />}
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <DeferredSection id="about" component={AboutSection} minHeight="58rem" />
      <DeferredSection id="skills" component={SkillsSection} minHeight="64rem" />
      <DeferredSection id="projects" component={ProjectsSection} minHeight="54rem" />
      <DeferredSection id="services" component={ServicesSection} minHeight="62rem" />
      <DeferredSection id="contact" component={ContactSection} minHeight="52rem" />
    </div>
  );
}
