import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { experience } from '../data/portfolio'
import { SectionHeader } from './About'

function MetricChip({ value, label }) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.05 }}
      className="flex flex-col items-center px-4 py-3 rounded-lg text-center"
      style={{
        background: 'rgba(0,255,136,0.06)',
        border: '1px solid rgba(0,255,136,0.15)',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#00ff88'; e.currentTarget.style.background = 'rgba(0,255,136,0.12)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,255,136,0.15)'; e.currentTarget.style.background = 'rgba(0,255,136,0.06)' }}
    >
      <span
        className="font-mono text-lg font-bold"
        style={{ color: '#00ff88', textShadow: '0 0 12px rgba(0,255,136,0.4)' }}
      >
        {value}
      </span>
      <span className="font-mono text-xs mt-1" style={{ color: '#6b7a99' }}>
        {label}
      </span>
    </motion.div>
  )
}

function TimelineItem({ job, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className="relative mb-12"
    >
      {/* Dot */}
      <div
        className="absolute rounded-full"
        style={{
          left: '-3.3rem',
          top: '1.2rem',
          width: 14,
          height: 14,
          background: '#00f5ff',
          boxShadow: '0 0 16px #00f5ff, 0 0 30px rgba(0,245,255,0.4)',
        }}
      />

      <motion.div
        whileHover={{ x: 4 }}
        transition={{ duration: 0.3 }}
        className="glass-card rounded-xl p-8"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
          <div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: '#e2e8f0' }}>
              {job.role}
            </h3>
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className="font-mono text-sm px-3 py-1 rounded"
                style={{
                  background: 'rgba(179,71,234,0.15)',
                  border: '1px solid rgba(179,71,234,0.3)',
                  color: '#b347ea',
                  letterSpacing: '0.1em',
                }}
              >
                {job.company}
              </span>
              <span className="text-sm" style={{ color: '#6b7a99' }}>
                {job.type}
              </span>
            </div>
          </div>
          <span
            className="font-mono text-sm px-3 py-1 rounded whitespace-nowrap"
            style={{
              background: 'rgba(0,245,255,0.08)',
              border: '1px solid rgba(0,245,255,0.2)',
              color: '#00f5ff',
            }}
          >
            {job.period}
          </span>
        </div>

        {/* Metrics */}
        <div className="flex gap-3 flex-wrap mb-6">
          {job.metrics.map((m) => (
            <MetricChip key={m.label} value={m.value} label={m.label} />
          ))}
        </div>

        {/* Bullets */}
        <ul className="flex flex-col gap-3 mb-6">
          {job.bullets.map((b, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.07 }}
              className="flex gap-3 text-sm leading-relaxed"
              style={{ color: '#6b7a99' }}
            >
              <span
                className="flex-shrink-0 mt-0.5"
                style={{ color: '#00f5ff', fontSize: '0.8rem' }}
              >
                ▸
              </span>
              <span dangerouslySetInnerHTML={{ __html: b.replace(/<strong>/g, '<strong style="color:#e2e8f0">') }} />
            </motion.li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {job.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-xs px-2 py-1 rounded"
              style={{
                background: 'rgba(179,71,234,0.08)',
                border: '1px solid rgba(179,71,234,0.2)',
                color: '#b347ea',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative z-10" style={{ padding: '6rem 4rem' }}>
      <SectionHeader num="02" title="EXPERIENCE" />

      <div className="relative" style={{ paddingLeft: '3rem' }}>
        {/* Timeline line */}
        <div
          className="absolute left-0 top-0 bottom-0 rounded"
          style={{
            width: 2,
            background: 'linear-gradient(to bottom, #00f5ff, #b347ea, transparent)',
            boxShadow: '0 0 10px rgba(0,245,255,0.3)',
          }}
        />

        {experience.map((job, i) => (
          <TimelineItem key={i} job={job} index={i} />
        ))}
      </div>
    </section>
  )
}
