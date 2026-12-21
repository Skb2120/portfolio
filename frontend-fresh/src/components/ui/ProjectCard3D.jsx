import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Cpu, ChevronLeft, ChevronRight, Star, Tag, Clock, Link2 } from 'lucide-react';

export function ProjectCard3D({
  project,
  index = 0,
  onExpand = () => {}
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const [touchStart, setTouchStart] = useState(null);

  // Handle touch for mobile flip
  const handleTouchStart = (e) => {
    setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY, time: Date.now() });
  };

  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0];
    const deltaX = touchEnd.clientX - touchStart.x;
    const deltaY = touchEnd.clientY - touchStart.y;
    const deltaTime = Date.now() - touchStart.time;

    // Tap detection (not swipe, short duration)
    if (Math.abs(deltaX) < 30 && Math.abs(deltaY) < 30 && deltaTime < 300) {
      setIsFlipped(!isFlipped);
    }
    setTouchStart(null);
  };

  // Keyboard accessibility
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsFlipped(!isFlipped);
    }
    if (e.key === 'Escape') {
      setIsFlipped(false);
    }
  };

  // Auto-flip back on mouse leave (desktop)
  const handleMouseLeave = () => {
    if (!isHovered) return; // Only auto-flip if not manually flipped
    setIsFlipped(false);
  };

  // Format tech stack
  const techStack = project.tech_stack || [];
  const displayTech = techStack.slice(0, 6);
  const remainingTech = techStack.length > 6 ? techStack.length - 6 : 0;

  return (
    <motion.article
      ref={cardRef}
      className="flip-card group relative"
      tabIndex={0}
      role="button"
      aria-label={`${project.title} project card. Press Enter to flip for details.`}
      aria-expanded={isFlipped}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); handleMouseLeave(); }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      style={{ perspective: '1000px', height: '100%', minHeight: '480px' }}
    >
      <div
        className="flip-card-inner relative w-full h-full"
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRONT FACE */}
        <div className="flip-card-front relative w-full h-full glass-card flex flex-col overflow-hidden">
          {/* Image/Preview Area */}
          <div className="relative w-full h-56 md:h-64 flex-shrink-0 overflow-hidden">
            {project.image_url ? (
              <motion.img
                src={project.image_url}
                alt={`${project.title} project preview`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out"
                loading="lazy"
                whileHover={{ scale: 1.05 }}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-neon-cyan/10 to-neon-emerald/10 flex items-center justify-center group-hover:from-neon-cyan/20 group-hover:to-neon-emerald/20 transition-all duration-500">
                <Cpu className="w-16 h-16 text-neon-cyan/50 group-hover:text-neon-cyan transition-colors duration-500" />
              </div>
            )}

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Badges Overlay */}
            <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              {project.domain && (
                <span className="badge badge-cyan">{project.domain}</span>
              )}
              {project.featured && (
                <span className="badge badge-amber flex items-center gap-1">
                  <Star className="w-3 h-3" aria-hidden="true" />
                  Featured
                </span>
              )}
            </div>

            {/* Links Overlay (GitHub/Demo) */}
            <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
              {project.github_url && (
                <motion.a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm px-4 py-2 flex items-center gap-1 glass-card"
                  aria-label={`View ${project.title} on GitHub`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Code</span>
                </motion.a>
              )}
              {project.project_url && (
                <motion.a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm px-4 py-2 flex items-center gap-1"
                  aria-label={`View ${project.title} live demo`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Demo</span>
                </motion.a>
              )}
            </div>

            {/* Flip Hint */}
            <motion.div
              className="absolute bottom-4 right-4 glass rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <ChevronRight className="w-4 h-4 text-neon-cyan" aria-hidden="true" />
            </motion.div>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              {project.domain && (
                <span className="badge badge-cyan">{project.domain}</span>
              )}
              {project.featured && (
                <span className="badge badge-amber flex items-center gap-1">
                  <Star className="w-3 h-3" aria-hidden="true" />
                  Featured
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-neon-cyan transition-colors">
              {project.title}
            </h3>

            <p className="text-text-secondary text-sm mb-4 line-clamp-2 flex-1">
              {project.short_description || project.description?.slice(0, 150) || 'No description available.'}
            </p>

            {/* Tech Stack Preview */}
            <div className="flex flex-wrap gap-2 mb-4">
              {displayTech.map((tech, i) => (
                <motion.span
                  key={`${tech}-${i}`}
                  className="px-2.5 py-1 text-xs font-mono text-text-muted bg-bg-elevated/50 border border-border-subtle rounded hover:border-neon-cyan/50 hover:text-neon-cyan transition-all"
                  whileHover={{ scale: 1.05, y: -1 }}
                >
                  {tech}
                </motion.span>
              ))}
              {remainingTech > 0 && (
                <span className="px-2.5 py-1 text-xs font-mono text-text-muted bg-bg-elevated/50 border border-border-subtle rounded">
                  +{remainingTech} more
                </span>
              )}
            </div>

            {/* Links */}
            <div className="flex gap-3 pt-4 border-t border-border-subtle">
              {project.github_url && (
                <motion.a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm px-4 py-2 flex items-center gap-1 flex-1 justify-center"
                  aria-label={`View ${project.title} on GitHub`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>Code</span>
                </motion.a>
              )}
              {project.project_url && (
                <motion.a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm px-4 py-2 flex items-center gap-1 flex-1 justify-center"
                  aria-label={`View ${project.title} live demo`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Demo</span>
                </motion.a>
              )}
              {!project.github_url && !project.project_url && (
                <span className="text-text-muted text-sm px-4 py-2 flex-1 text-center">Private Project</span>
              )}
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="flip-card-back absolute w-full h-full glass-strong flex flex-col overflow-y-auto p-6 lg:p-8">
          <div className="flex-1 overflow-y-auto pr-2">
            {/* Close Button */}
            <div className="flex justify-end mb-4">
              <motion.button
                onClick={() => setIsFlipped(false)}
                className="glass rounded-full p-2 text-text-muted hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close project details"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Project Header */}
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {project.domain && (
                  <span className="badge badge-cyan">{project.domain}</span>
                )}
                {project.featured && (
                  <span className="badge badge-amber flex items-center gap-1">
                    <Star className="w-3 h-3" aria-hidden="true" />
                    Featured
                  </span>
                )}
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-text-primary mb-3 font-display">
                {project.title}
              </h3>

              <p className="text-text-secondary leading-relaxed mb-4">
                {project.description || project.short_description || 'No detailed description available.'}
              </p>

              {/* Meta Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {project.start_date && (
                  <div className="flex items-center gap-2 text-text-secondary text-sm">
                    <Clock className="w-4 h-4 text-neon-cyan" aria-hidden="true" />
                    <span>Started: {new Date(project.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                  </div>
                )}
                {project.end_date && (
                  <div className="flex items-center gap-2 text-text-secondary text-sm">
                    <Clock className="w-4 h-4 text-neon-emerald" aria-hidden="true" />
                    <span>Completed: {new Date(project.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Tech Stack Full */}
            {techStack.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-neon-cyan" aria-hidden="true" />
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, i) => (
                    <motion.span
                      key={`${tech}-${i}`}
                      className="px-3 py-1.5 text-sm font-mono text-text-primary bg-bg-elevated/50 border border-border-subtle rounded-lg hover:border-neon-cyan/50 hover:text-neon-cyan transition-all"
                      whileHover={{ scale: 1.05, y: -2 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.03, duration: 0.3 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}

            {/* Features/Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4 text-neon-amber" aria-hidden="true" />
                  Key Highlights
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.05, duration: 0.3 }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan mt-2 flex-shrink-0" aria-hidden="true" />
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Links Section */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-border-subtle">
              {project.github_url && (
                <motion.a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-2.5 flex items-center gap-2"
                  aria-label={`View ${project.title} on GitHub`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>View Source Code</span>
                </motion.a>
              )}
              {project.project_url && (
                <motion.a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-5 py-2.5 flex items-center gap-2"
                  aria-label={`View ${project.title} live demo`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </motion.a>
              )}
              {project.docs_url && (
                <motion.a
                  href={project.docs_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost px-5 py-2.5 flex items-center gap-2"
                  aria-label={`View ${project.title} documentation`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link2 className="w-4 h-4" aria-hidden="true" />
                  <span>Documentation</span>
                </motion.a>
              )}
            </div>
          </div>

          {/* Flip Back Hint */}
          <motion.div className="text-center text-text-muted text-sm mt-4 pt-4 border-t border-border-subtle">
            <ChevronLeft className="w-4 h-4 inline-block mr-1 text-neon-cyan animate-ping" aria-hidden="true" />
            Click or press ESC to go back
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard3D;