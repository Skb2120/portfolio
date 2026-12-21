# CyberTech Portfolio - Design System MASTER

**Product Type:** Developer Portfolio / Embedded Systems & IoT Engineer
**Aesthetic:** Dark Cyber/Tech — deep space backgrounds, cyan/emerald neon accents, glassmorphism, circuit-board 3D aesthetics
**Target Audience:** Technical recruiters, engineering managers, hardware/embedded clients, open-source community
**Stack:** React 18 + Vite, Tailwind CSS, Framer Motion, GSAP, Three.js (@react-three/fiber, @react-three/drei), Lucide Icons

---

## 1. Color System (Semantic Tokens)

### Core Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg-deep` | `#050510` | Deepest background, hero canvas |
| `--color-bg-base` | `#0a0a1a` | Main page background |
| `--color-bg-elevated` | `#12122a` | Cards, panels, elevated surfaces |
| `--color-bg-glass` | `rgba(26, 26, 46, 0.6)` | Glassmorphism cards |
| `--color-bg-glass-strong` | `rgba(26, 26, 46, 0.85)` | Modals, strong emphasis panels |
| `--color-border-subtle` | `rgba(255, 255, 255, 0.06)` | Default glass borders |
| `--color-border-accent` | `rgba(0, 229, 255, 0.3)` | Hover/focus borders, active states |
| `--color-border-emerald` | `rgba(16, 185, 129, 0.3)` | Success/secondary accent borders |

### Accent Colors (Neon Glow)
| Token | Value | Usage |
|-------|-------|-------|
| `--color-cyan` | `#00e5ff` | Primary actions, links, primary glow |
| `--color-cyan-dim` | `#00b8d4` | Hover states, less intense |
| `--color-cyan-bright` | `#67f0ff` | Highlight, on-dark text |
| `--color-emerald` | `#10b981` | Success, secondary CTAs, data viz |
| `--color-emerald-dim` | `#059669` | Hover states |
| `--color-amber` | `#fbbf24` | Warning, featured badges, highlights |
| `--color-amber-dim` | `#f59e0b` | Hover states |
| `--color-magenta` | `#d946ef` | Tertiary accent, creative highlights |
| `--color-red` | `#ef4444` | Errors, destructive actions |

### Text Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-text-primary` | `#ffffff` | Headlines, primary content |
| `--color-text-secondary` | `#b0b0c8` | Body text, descriptions |
| `--color-text-muted` | `#6a6a8a` | Placeholders, meta info, disabled |
| `--color-text-inverse` | `#0a0a1a` | On-neon buttons |

### Gradient Tokens
```css
--gradient-primary: linear-gradient(135deg, #00e5ff, #10b981);
--gradient-cyan: linear-gradient(135deg, #00e5ff, #67f0ff);
--gradient-emerald: linear-gradient(135deg, #10b981, #34d399);
--gradient-amber: linear-gradient(135deg, #fbbf24, #fcd34d);
--gradient-magenta: linear-gradient(135deg, #d946ef, #f0abfc);
--gradient-glass-rim: linear-gradient(135deg, rgba(0,229,255,0.3), rgba(16,185,129,0.2));
--gradient-radial-glow: radial-gradient(circle at center, rgba(0,229,255,0.15), transparent 70%);
```

### CSS Variable Implementation (Tailwind Config)
```js
// tailwind.config.js additions
colors: {
  bg: {
    deep: '#050510',
    base: '#0a0a1a',
    elevated: '#12122a',
    glass: 'rgba(26, 26, 46, 0.6)',
    'glass-strong': 'rgba(26, 26, 46, 0.85)',
  },
  border: {
    subtle: 'rgba(255, 255, 255, 0.06)',
    accent: 'rgba(0, 229, 255, 0.3)',
    emerald: 'rgba(16, 185, 129, 0.3)',
  },
  text: {
    primary: '#ffffff',
    secondary: '#b0b0c8',
    muted: '#6a6a8a',
    inverse: '#0a0a1a',
  },
  neon: {
    cyan: '#00e5ff',
    'cyan-dim': '#00b8d4',
    'cyan-bright': '#67f0ff',
    emerald: '#10b981',
    'emerald-dim': '#059669',
    amber: '#fbbf24',
    'amber-dim': '#f59e0b',
    magenta: '#d946ef',
    red: '#ef4444',
  }
}
```

---

## 2. Typography System

### Font Families
```css
--font-sans: 'Space Grotesk', 'Inter', system-ui, sans-serif;  /* Headlines, UI */
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;           /* Code, tech specs, data */
--font-display: 'Syne', 'Space Grotesk', sans-serif;             /* Hero titles, large display */
```

### Type Scale (Fluid, clamp-based)
| Element | Size (clamp) | Line Height | Weight | Letter Spacing |
|---------|-------------|-------------|--------|----------------|
| Display XL (Hero) | `clamp(3.5rem, 8vw, 7rem)` | 1.05 | 700 | -0.03em |
| Display L | `clamp(2.5rem, 5vw, 4rem)` | 1.1 | 600 | -0.02em |
| Display M | `clamp(2rem, 3.5vw, 3rem)` | 1.15 | 600 | -0.01em |
| H1 | `clamp(1.75rem, 3vw, 2.5rem)` | 1.2 | 600 | 0 |
| H2 | `clamp(1.5rem, 2.5vw, 2rem)` | 1.25 | 600 | 0 |
| H3 | `clamp(1.25rem, 2vw, 1.5rem)` | 1.3 | 500 | 0 |
| Body LG | `clamp(1.125rem, 1.5vw, 1.25rem)` | 1.6 | 400 | 0 |
| Body | `1rem` | 1.6 | 400 | 0 |
| Body SM | `0.875rem` | 1.5 | 400 | 0 |
| Caption | `0.75rem` | 1.4 | 400 | 0.02em |
| Code | `0.875rem` | 1.5 | 400 | 0 |

### Text Gradient Utilities
```css
.text-gradient-primary { background: var(--gradient-primary); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.text-gradient-cyan { background: var(--gradient-cyan); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.text-gradient-emerald { background: var(--gradient-emerald); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.text-gradient-amber { background: var(--gradient-amber); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
```

---

## 3. Spacing & Layout System

### Base Unit: 4px (0.25rem)
### Spacing Scale
| Token | Value | Usage |
|-------|-------|-------|
| `--space-px` | `1px` | Hairline borders |
| `--space-0` | `0` | Reset |
| `--space-1` | `0.25rem` (4px) | Tight inline gaps |
| `--space-2` | `0.5rem` (8px) | Button padding, small gaps |
| `--space-3` | `0.75rem` (12px) | Form field gaps, card padding |
| `--space-4` | `1rem` (16px) | Base card padding, component gaps |
| `--space-5` | `1.25rem` (20px) | Section element gaps |
| `--space-6` | `1.5rem` (24px) | Card internal spacing |
| `--space-8` | `2rem` (32px) | Section padding (mobile) |
| `--space-10` | `2.5rem` (40px) | Section padding (tablet) |
| `--space-12` | `3rem` (48px) | Section padding (desktop) |
| `--space-16` | `4rem` (64px) | Large section gaps |
| `--space-20` | `5rem` (80px) | Hero vertical padding |
| `--space-24` | `6rem` (96px) | Extra large gaps |

### Container Widths
```css
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1440px;  /* Max width for ultra-wide */
```

### Grid System
- **Mobile**: 4-column grid (gap: 16px)
- **Tablet**: 8-column grid (gap: 24px)
- **Desktop**: 12-column grid (gap: 32px)
- **Ultra-wide**: 12-column grid, max 1440px centered

---

## 4. Glassmorphism System

### Layer Definitions
```css
/* Layer 1: Subtle - background elements, large panels */
.glass-subtle {
  background: rgba(26, 26, 46, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.04);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
}

/* Layer 2: Standard - cards, components */
.glass {
  background: rgba(26, 26, 46, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

/* Layer 3: Strong - modals, emphasized panels */
.glass-strong {
  background: rgba(26, 26, 46, 0.85);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(0, 229, 255, 0.15);
  box-shadow: 
    0 12px 40px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

/* Layer 4: Neon-border - interactive hover, active states */
.glass-neon {
  border: 1px solid rgba(0, 229, 255, 0.3);
  box-shadow: 
    0 0 20px rgba(0, 229, 255, 0.15),
    inset 0 0 20px rgba(0, 229, 255, 0.05);
}

/* Layer 5: Emerald-border - success/secondary states */
.glass-emerald {
  border: 1px solid rgba(16, 185, 129, 0.3);
  box-shadow: 
    0 0 20px rgba(16, 185, 129, 0.15),
    inset 0 0 20px rgba(16, 185, 129, 0.05);
}
```

### Hover/Active Transitions
```css
.glass-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.glass-card:hover {
  border-color: rgba(0, 229, 255, 0.4);
  box-shadow: 
    0 20px 50px rgba(0, 0, 0, 0.6),
    0 0 40px rgba(0, 229, 255, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  transform: translateY(-4px);
}
.glass-card:active {
  transform: translateY(-2px) scale(0.99);
  transition-duration: 0.1s;
}
```

---

## 5. Animation & Motion System

### Timing Functions
```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-spring: cubic-bezier(0.36, 0, 0.66, -0.56);
--ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
--ease-emphasized: cubic-bezier(0.05, 0.7, 0.1, 1);
```

### Duration Tokens
| Token | Value | Usage |
|-------|-------|-------|
| `--duration-instant` | `50ms` | Micro-feedback (button press) |
| `--duration-fast` | `150ms` | Hover transitions, small UI |
| `--duration-base` | `300ms` | Standard transitions, card flips |
| `--duration-slow` | `500ms` | Section reveals, modals |
| `--duration-slower` | `800ms` | Page transitions, hero animations |
| `--duration-cinematic` | `1200ms` | Hero entrance, complex choreography |

### Animation Patterns

#### 1. Entrance Reveal (Staggered)
```js
// Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.2 } }
};
const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};
```

#### 2. 3D Card Flip (Projects)
```css
.flip-card {
  perspective: 1000px;
}
.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  transform-style: preserve-3d;
}
.flip-card:hover .flip-card-inner {
  transform: rotateY(180deg);
}
.flip-card-front,
.flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 16px;
}
.flip-card-back {
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 24px;
}
```

#### 3. GSAP Scroll-Triggered (Hero 3D)
```js
// Parallax depth on scroll
gsap.to('.hero-3d-layer-1', { yPercent: -20, ease: 'none', scrollTrigger: { trigger: '#home', scrub: 1 } });
gsap.to('.hero-3d-layer-2', { yPercent: -40, ease: 'none', scrollTrigger: { trigger: '#home', scrub: 1 } });
gsap.to('.hero-3d-layer-3', { yPercent: -60, ease: 'none', scrollTrigger: { trigger: '#home', scrub: 1 } });
```

#### 4. Magnetic Buttons
```js
// GSAP magnetic attraction
const magnetic = (element, strength = 0.3) => {
  element.addEventListener('mousemove', (e) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(element, { x: x * strength, y: y * strength, duration: 0.3, ease: 'power3.out' });
  });
  element.addEventListener('mouseleave', () => gsap.to(element, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' }));
};
```

---

## 6. Component Patterns

### Button Variants
```css
/* Primary - Neon gradient fill */
.btn-primary {
  background: var(--gradient-primary);
  color: var(--color-text-inverse);
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 500;
  transition: all var(--duration-base) var(--ease-standard);
}
.btn-primary:hover {
  box-shadow: 0 0 30px rgba(0, 229, 255, 0.5), 0 0 60px rgba(16, 185, 129, 0.3);
  transform: translateY(-2px);
}

/* Secondary - Glass with neon border */
.btn-secondary {
  background: transparent;
  border: 1px solid var(--color-border-accent);
  color: var(--color-neon-cyan);
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 500;
  transition: all var(--duration-base) var(--ease-standard);
}
.btn-secondary:hover {
  background: rgba(0, 229, 255, 0.1);
  box-shadow: 0 0 20px rgba(0, 229, 255, 0.3);
}

/* Ghost - Text only, neon on hover */
.btn-ghost {
  background: transparent;
  color: var(--color-neon-cyan);
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 500;
  transition: all var(--duration-fast) var(--ease-standard);
}
.btn-ghost:hover {
  background: rgba(0, 229, 255, 0.1);
}
```

### Input / Form Fields
```css
.field-wrapper {
  position: relative;
}
.field-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}
.field-input {
  width: 100%;
  padding: 14px 16px;
  background: var(--color-bg-glass);
  border: 1px solid var(--color-border-subtle);
  border-radius: 10px;
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  font-size: 1rem;
  transition: all var(--duration-fast) var(--ease-standard);
}
.field-input:focus {
  outline: none;
  border-color: var(--color-neon-cyan);
  box-shadow: 0 0 0 3px rgba(0, 229, 255, 0.15);
}
.field-input::placeholder {
  color: var(--color-text-muted);
}
.field-error {
  margin-top: 6px;
  font-size: 0.75rem;
  color: var(--color-neon-red);
}
```

### Badge / Tag Variants
```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  font-size: 0.7rem;
  font-weight: 600;
  border-radius: 9999px;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
.badge-cyan { background: rgba(0, 229, 255, 0.15); color: var(--color-neon-cyan); border: 1px solid rgba(0, 229, 255, 0.3); }
.badge-emerald { background: rgba(16, 185, 129, 0.15); color: var(--color-neon-emerald); border: 1px solid rgba(16, 185, 129, 0.3); }
.badge-amber { background: rgba(251, 191, 36, 0.15); color: var(--color-neon-amber); border: 1px solid rgba(251, 191, 36, 0.3); }
.badge-magenta { background: rgba(217, 70, 239, 0.15); color: var(--color-neon-magenta); border: 1px solid rgba(217, 70, 239, 0.3); }
```

---

## 7. 3D / Three.js Integration Guidelines

### Scene Composition
- **Canvas DPR**: `[1, 1.5]` (performance/quality balance)
- **Camera**: `position: [0, 3, 6]`, `fov: 42` (slightly wide for immersion)
- **OrbitControls**: `autoRotate: true`, `autoRotateSpeed: 0.5`, disable pan/zoom for hero
- **Lighting**: 
  - Ambient: `intensity: 1.4`
  - Key (cyan): `position: [3, 5, 4]`, `intensity: 35`, `color: #00e5ff`
  - Fill (emerald): `position: [-4, 2, -3]`, `intensity: 20`, `color: #10b981`

### Performance Budgets
- **Triangle count**: < 50k for hero scene
- **Draw calls**: < 50
- **Texture memory**: < 50MB
- **Frame time**: < 16.6ms (60fps), < 33ms (30fps fallback)

### Responsive 3D
```js
// Reduce complexity on mobile
const isMobile = window.innerWidth < 768;
const complexity = isMobile ? 'low' : 'high';
// - Reduce component count
// - Simpler materials (MeshBasicMaterial vs Standard)
// - Disable autoRotate on mobile (user controls via touch)
// - Lower DPR cap: [1, 1.25]
```

---

## 8. Accessibility & Reduced Motion

### Focus Management
```css
:focus-visible {
  outline: 2px solid var(--color-neon-cyan);
  outline-offset: 3px;
}
button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  box-shadow: 0 0 0 4px rgba(0, 229, 255, 0.2);
}
```

### Reduced Motion (prefers-reduced-motion)
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .flip-card-inner {
    transition: none !important;
  }
  /* Replace 3D flip with simple fade on reduced motion */
  .flip-card:hover .flip-card-inner {
    transform: none !important;
  }
  .flip-card-back {
    position: static !important;
    transform: none !important;
    opacity: 0;
    transition: opacity 0.3s ease !important;
  }
  .flip-card:hover .flip-card-back {
    opacity: 1;
  }
}
```

### Semantic HTML & ARIA
- All interactive elements have accessible names
- Decorative icons: `aria-hidden="true"`
- Live regions for toast notifications
- Proper heading hierarchy (h1 → h2 → h3)
- Color contrast: ≥ 4.5:1 for text, ≥ 3:1 for UI elements

---

## 9. Responsive Breakpoints

```css
/* Mobile First */
--bp-sm: 640px;   /* Large phone */
--bp-md: 768px;   /* Tablet */
--bp-lg: 1024px;  /* Laptop */
--bp-xl: 1280px;  /* Desktop */
--bp-2xl: 1440px; /* Ultra-wide */
```

### Key Responsive Behaviors
| Component | Mobile (<640) | Tablet (640-1024) | Desktop (>1024) |
|-----------|---------------|-------------------|-----------------|
| Hero 3D | Full screen, no orbit | Reduced orbit, simplified | Full orbit, auto-rotate |
| Project Cards | 1 col, flip on tap | 2 col, flip on hover | 3 col, flip on hover |
| Nav | Hamburger menu | Condensed links | Full links |
| Section Padding | 48px | 64px | 96px |
| Type Scale | clamp min | clamp mid | clamp max |

---

## 10. Page-Specific Overrides

Pages may extend this master by creating files in `design-system/cybertech-portfolio/pages/`:

- `home.md` — Hero, About, Skills, Projects, Services, Contact sections
- `admin-dashboard.md` — Dashboard metrics, data tables, admin forms
- `admin-projects.md` — CRUD interfaces for projects
- `admin-skills.md` — Skill management UI
- `admin-services.md` — Service management UI
- `admin-messages.md` — Message inbox, detail view
- `admin-settings.md` — Settings forms, preferences

**Override Priority:** Page file > MASTER.md > Tailwind defaults

---

## 11. Implementation Checklist

### Phase 1: Core System (Week 1)
- [ ] Update `tailwind.config.js` with semantic color tokens
- [ ] Update `globals.css` with glassmorphism layers, animation utilities
- [ ] Add Space Grotesk + Syne fonts (Google Fonts)
- [ ] Create base component library (Button, Card, Input, Badge, Modal)

### Phase 2: Hero & 3D (Week 1-2)
- [ ] Refactor HeroSection with improved 3D scene
- [ ] Add scroll-triggered parallax layers
- [ ] Implement magnetic CTA buttons
- [ ] Add particle/glow ambient effects

### Phase 3: Project Cards 3D Flip (Week 2)
- [ ] Create `ProjectCard3D` component with flip animation
- [ ] Design front face (image, title, tags, links)
- [ ] Design back face (full description, tech stack, details, links)
- [ ] Implement reduced-motion fallback

### Phase 4: Sections & Layout (Week 2-3)
- [ ] Refactor Layout with improved glassmorphism nav
- [ ] Upgrade About, Skills, Services, Contact sections
- [ ] Add scroll-reveal animations (Framer Motion)
- [ ] Implement section transition choreography

### Phase 5: Admin Polish (Week 3)
- [ ] Redesign AdminDashboard with data viz
- [ ] Upgrade Admin forms with glassmorphism
- [ ] Add toast notification system polish
- [ ] Implement responsive admin tables

### Phase 6: QA & Performance (Week 3-4)
- [ ] Lighthouse audit (target: 90+ Performance, 100 Accessibility)
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
- [ ] Mobile device testing (iOS Safari, Chrome Android)
- [ ] 3D scene performance profiling
- [ ] Reduced motion verification

---

## 12. Anti-Patterns to Avoid

| Anti-Pattern | Correct Approach |
|--------------|------------------|
| Raw hex colors in components | Use semantic CSS variables / Tailwind tokens |
| `width/height` animations | Use `transform: scale/translate` |
| Single duration for all transitions | Use duration tokens based on complexity |
| Hover-only interactions | Always provide focus/tap equivalents |
| Emoji as icons | Use Lucide React SVG icons |
| Fixed pixel containers | Use fluid `clamp()` and max-width |
| Disabling zoom | Allow user zoom, test at 200% |
| Animating `background-position` | Use `transform` or `opacity` |
| No reduced-motion support | Always respect `prefers-reduced-motion` |
| Mixing glass opacity randomly | Use defined layer system (4 layers) |

---

## 13. Resources & References

- **Tailwind Config**: `frontend/tailwind.config.js`
- **Global Styles**: `frontend/src/styles/globals.css`
- **Component Library**: `frontend/src/components/ui/`
- **3D Components**: `frontend/src/components/3d/`
- **Sections**: `frontend/src/components/sections/`
- **Pages**: `frontend/src/pages/`
- **Admin Pages**: `frontend/src/pages/admin/`

---

*Last Updated: 2026-12-09*
*Version: 1.0.0*
*Author: Design System Initiative*