import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Cpu, ChevronLeft, ChevronRight, Star, Tag, Clock, Link2 } from 'lucide-react';

export function ProjectCard3D({ project, index = 0 }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const techStack = Array.isArray(project.tech_stack) ? project.tech_stack : [];
  const toggleCard = (event) => {
    if (event.target.closest('a, button')) return;
    setIsFlipped((flipped) => !flipped);
  };

  return (
    <motion.article
      className={'flip-card group relative' + (isFlipped ? ' flipped' : '')}
      role="group"
      aria-label={project.title + ' project card'}
      onClick={toggleCard}
      onKeyDown={(event) => { if (event.key === 'Escape') setIsFlipped(false); }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      style={{ perspective: '1000px', minHeight: '500px' }}
    >
      <div className="flip-card-inner relative w-full h-full" style={{ transformStyle: 'preserve-3d', transition: 'transform 700ms cubic-bezier(0.2, 0.75, 0.25, 1)', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
        <section className="flip-card-front absolute inset-0 glass-card flex flex-col overflow-hidden" aria-hidden={isFlipped}>
          <div className="project-card-image relative shrink-0 overflow-hidden bg-bg-elevated">
            {project.image_url ? (
              <img src={project.image_url} alt={project.title + ' project preview'} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-neon-cyan/10 to-neon-emerald/10"><Cpu className="h-16 w-16 text-neon-cyan/55" aria-hidden="true" /></div>
            )}
          </div>

          <div className="project-card-content flex flex-1 flex-col">
            <div className="project-card-meta" aria-label="Project categories">
              {project.domain && <span className="badge badge-cyan">{project.domain}</span>}
              {project.featured && <span className="badge badge-amber inline-flex items-center gap-1"><Star className="h-3 w-3" aria-hidden="true" />Featured</span>}
            </div>
            <h3 className="project-card-title font-display font-bold text-text-primary transition-colors group-hover:text-neon-cyan">{project.title}</h3>
            <p className="project-card-description line-clamp-3 text-sm leading-relaxed text-text-secondary">{project.short_description || project.description || 'Open this project to see the full details.'}</p>
            <button type="button" tabIndex={isFlipped ? -1 : 0} onClick={(event) => { event.stopPropagation(); setIsFlipped(true); }} className="project-card-action mt-auto flex w-full items-center justify-between rounded-xl border border-border-accent bg-white/[0.03] px-4 py-3 text-sm font-semibold text-neon-cyan transition-colors hover:bg-neon-cyan/10" aria-label={'Show details for ' + project.title}>
              <span>Explore project</span><ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="flip-card-back absolute inset-0 glass-strong flex flex-col overflow-y-auto p-6 lg:p-7" aria-hidden={!isFlipped}>
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="flex flex-wrap gap-2 pt-1">
              {project.domain && <span className="badge badge-cyan">{project.domain}</span>}
              {project.featured && <span className="badge badge-amber inline-flex items-center gap-1"><Star className="h-3 w-3" aria-hidden="true" />Featured</span>}
            </div>
            <button type="button" tabIndex={isFlipped ? 0 : -1} onClick={(event) => { event.stopPropagation(); setIsFlipped(false); }} className="shrink-0 rounded-full border border-white/10 p-2 text-text-muted transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan" aria-label="Close project details">
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <h3 className="mb-3 font-display text-2xl font-bold leading-tight text-text-primary">{project.title}</h3>
          <p className="mb-5 text-sm leading-relaxed text-text-secondary">{project.description || project.short_description || 'Project details are not available yet.'}</p>

          {(project.start_date || project.end_date) && <div className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-text-muted">
            {project.start_date && <span className="inline-flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-neon-cyan" aria-hidden="true" />Started {new Date(project.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>}
            {project.end_date && <span className="inline-flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-neon-emerald" aria-hidden="true" />Completed {new Date(project.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>}
          </div>}

          {techStack.length > 0 && <div className="mb-5">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-muted"><Tag className="h-4 w-4 text-neon-cyan" aria-hidden="true" />Technology stack</h4>
            <div className="flex flex-wrap gap-2">{techStack.map((tech) => <span key={tech} className="rounded-lg border border-border-subtle bg-bg-elevated/70 px-2.5 py-1.5 font-mono text-xs text-text-secondary">{tech}</span>)}</div>
          </div>}

          {Array.isArray(project.highlights) && project.highlights.length > 0 && <div className="mb-5">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">Key highlights</h4>
            <ul className="space-y-2">{project.highlights.map((highlight, i) => <li key={i} className="flex gap-2 text-sm leading-relaxed text-text-secondary"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan" aria-hidden="true" />{highlight}</li>)}</ul>
          </div>}

          <div className="mt-auto flex flex-wrap gap-2 border-t border-border-subtle pt-4">
            {project.github_url && <a tabIndex={isFlipped ? 0 : -1} href={project.github_url} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} className="btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm"><Github className="h-4 w-4" aria-hidden="true" />Source code</a>}
            {project.project_url && <a tabIndex={isFlipped ? 0 : -1} href={project.project_url} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"><ExternalLink className="h-4 w-4" aria-hidden="true" />Live demo</a>}
            {project.docs_url && <a tabIndex={isFlipped ? 0 : -1} href={project.docs_url} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} className="btn-ghost inline-flex items-center gap-2 px-4 py-2 text-sm"><Link2 className="h-4 w-4" aria-hidden="true" />Documentation</a>}
            {!project.github_url && !project.project_url && !project.docs_url && <span className="text-xs text-text-muted">{project.demo ? 'Sample content for the local demo' : 'Project links not provided'}</span>}
          </div>
          <p className="mt-4 text-center text-xs text-text-muted">Click the card or use the arrow to return</p>
        </section>
      </div>
    </motion.article>
  );
}

export default ProjectCard3D;
