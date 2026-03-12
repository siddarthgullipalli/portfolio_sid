import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { projects } from '../data/portfolio'
import { SectionHeader } from './About'

const icons = {
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
      <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
    </svg>
  ),
  cpu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
      <rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" />
      <line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
}

const categories = ['ALL', 'AI/ML', 'AGENTS', 'CV', 'DATA ENG', 'ML · STREAMING']

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -8, scale: 1.01 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-xl overflow-hidden flex flex-col h-full"
      style={{
        background: 'rgba(10,16,32,0.85)',
        border: `1px solid ${hovered ? project.color + '50' : 'rgba(0,245,255,0.08)'}`,
        backdropFilter: 'blur(20px)',
        boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${project.color}15` : 'none',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Glow on hover */}
      <motion.div
        className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${project.color}20, transparent 70%)` }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative z-10 p-7 flex flex-col h-full">
        {/* Header row */}
        <div className="flex items-start justify-between mb-5">
          <motion.div
            animate={{ borderColor: hovered ? project.color : 'rgba(0,245,255,0.12)' }}
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{
              background: `${project.color}15`,
              border: '1px solid rgba(0,245,255,0.12)',
              color: project.color,
              transition: 'border-color 0.3s, box-shadow 0.3s',
              boxShadow: hovered ? `0 0 16px ${project.color}40` : 'none',
            }}
          >
            {icons[project.icon]}
          </motion.div>
          <div className="flex gap-2 flex-wrap justify-end">
            {project.featured && (
              <span
                className="font-mono text-xs px-2 py-1 rounded"
                style={{
                  background: 'rgba(0,245,255,0.12)',
                  border: '1px solid rgba(0,245,255,0.3)',
                  color: '#00f5ff',
                  letterSpacing: '0.08em',
                }}
              >
                FEATURED
              </span>
            )}
            <span
              className="font-mono text-xs px-2 py-1 rounded"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#6b7a99',
                letterSpacing: '0.06em',
              }}
            >
              {project.category}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3
          className="text-xl font-bold mb-1 transition-colors duration-200"
          style={{ color: hovered ? project.color : '#e2e8f0' }}
        >
          {project.name}
        </h3>
        <p className="text-sm mb-4 italic" style={{ color: '#6b7a99' }}>
          {project.subtitle}
        </p>

        {/* Description */}
        <p
          className="text-sm leading-relaxed mb-5 flex-1"
          style={{ color: '#6b7a99' }}
          dangerouslySetInnerHTML={{ __html: project.description.replace(/<strong>/g, '<strong style="color:#e2e8f0">') }}
        />

        {/* Stats (if any) */}
        {project.stats.length > 0 && (
          <div className="flex gap-3 mb-5 flex-wrap">
            {project.stats.map((s) => (
              <div
                key={s.label}
                className="flex-1 min-w-[70px] text-center py-2 px-3 rounded-lg"
                style={{
                  background: `${project.color}08`,
                  border: `1px solid ${project.color}20`,
                  transition: 'all 0.2s ease',
                }}
              >
                <div
                  className="font-mono text-base font-bold"
                  style={{ color: project.color }}
                >
                  {s.value}
                </div>
                <div className="font-mono text-xs mt-0.5" style={{ color: '#6b7a99' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-xs px-2 py-1 rounded"
              style={{
                background: 'rgba(179,71,234,0.06)',
                border: '1px solid rgba(179,71,234,0.15)',
                color: '#b347ea',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('ALL')

  const filtered = filter === 'ALL'
    ? projects
    : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="relative z-10" style={{ padding: '6rem 4rem' }}>
      <SectionHeader num="03" title="PROJECTS" />

      {/* Filter tabs */}
      <div className="flex gap-2 mb-10 flex-wrap">
        {categories.map(cat => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setFilter(cat)}
            className="font-mono text-xs px-4 py-2 rounded transition-all duration-200"
            style={{
              background: filter === cat ? 'rgba(0,245,255,0.15)' : 'rgba(255,255,255,0.03)',
              border: filter === cat ? '1px solid rgba(0,245,255,0.5)' : '1px solid rgba(255,255,255,0.08)',
              color: filter === cat ? '#00f5ff' : '#6b7a99',
              letterSpacing: '0.1em',
              boxShadow: filter === cat ? '0 0 12px rgba(0,245,255,0.2)' : 'none',
            }}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid gap-6"
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(440px, 1fr))',
        }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard project={p} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
