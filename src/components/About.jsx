import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { personal, education } from '../data/portfolio'

function OrbProfile() {
  return (
    <div className="relative w-44 h-44 flex items-center justify-center mx-auto mb-8">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border"
          style={{
            width: `${100 - i * 16}%`,
            height: `${100 - i * 16}%`,
            borderColor: ['rgba(0,245,255,0.2)', 'rgba(179,71,234,0.3)', 'rgba(0,255,136,0.2)'][i],
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: [8, 6, 4][i], repeat: Infinity, ease: 'linear', direction: i === 1 ? 'reverse' : 'normal' }}
        />
      ))}
      <div
        className="relative z-10 w-24 h-24 rounded-full flex items-center justify-center font-mono text-3xl font-bold"
        style={{
          background: 'radial-gradient(circle at 40% 40%, rgba(0,245,255,0.3), rgba(179,71,234,0.3))',
          border: '2px solid #00f5ff',
          color: '#00f5ff',
          boxShadow: '0 0 30px rgba(0,245,255,0.3), inset 0 0 20px rgba(0,245,255,0.1)',
          textShadow: '0 0 20px rgba(0,245,255,0.5)',
        }}
      >
        SG
      </div>
    </div>
  )
}

const tags = ['Python', 'Apache Kafka', 'AWS', 'LangGraph', 'PySpark', 'GPT-4', 'Airflow', 'RAG', 'YOLOv8', 'Redshift', 'FastAPI', 'Docker']

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" className="section-container relative z-10" style={{ padding: '6rem 4rem' }}>
      {/* Section Header */}
      <SectionHeader num="01" title="ABOUT ME" />

      <div
        ref={ref}
        className="grid gap-16"
        style={{ gridTemplateColumns: '1fr 380px' }}
      >
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <p
            className="text-xl font-medium mb-5 leading-relaxed"
            style={{ color: '#e2e8f0' }}
          >
            I'm a{' '}
            <span className="text-glow-cyan">Data Engineer</span>{' '}
            and{' '}
            <span className="text-glow-cyan">AI/ML Engineer</span>{' '}
            who turns raw chaos into intelligent systems.
          </p>
          <p className="mb-4 leading-relaxed" style={{ color: '#6b7a99' }}>
            Currently pursuing my{' '}
            <strong style={{ color: '#e2e8f0' }}>MS in Data Analytics</strong> at San Jose State
            University, I specialize in building production-grade data pipelines, real-time
            streaming architectures, and AI-powered systems that scale.
          </p>
          <p className="mb-8 leading-relaxed" style={{ color: '#6b7a99' }}>
            From processing{' '}
            <strong style={{ color: '#e2e8f0' }}>50K+ daily healthcare transactions</strong> at a
            startup to architecting{' '}
            <strong style={{ color: '#e2e8f0' }}>RAG systems with 100% retrieval accuracy</strong>{' '}
            — I build things that matter.
          </p>

          {/* Education */}
          <h3
            className="font-mono text-sm tracking-widest mb-4 uppercase"
            style={{ color: '#6b7a99' }}
          >
            Education
          </h3>
          <div className="flex flex-col gap-4">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="glass-card flex gap-4 p-5 rounded-xl"
                style={{ transition: 'all 0.3s ease' }}
              >
                <span className="text-2xl flex-shrink-0">{edu.icon}</span>
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: '#e2e8f0' }}>
                    {edu.school}
                  </h4>
                  <p className="text-sm mb-1" style={{ color: '#00f5ff' }}>
                    {edu.degree}
                  </p>
                  <p className="font-mono text-xs" style={{ color: '#6b7a99' }}>
                    {edu.courses}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
          className="glass-card rounded-2xl p-8 flex flex-col items-center gap-6"
          style={{ position: 'sticky', top: 100, alignSelf: 'start' }}
        >
          <OrbProfile />

          {/* Tags */}
          <div className="flex flex-wrap gap-2 justify-center">
            {tags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ y: -2, scale: 1.05 }}
                className="font-mono text-xs px-3 py-1 rounded-full transition-all duration-200"
                style={{
                  background: 'rgba(0,245,255,0.08)',
                  border: '1px solid rgba(0,245,255,0.2)',
                  color: '#00f5ff',
                  cursor: 'default',
                }}
                onMouseEnter={e => e.target.style.boxShadow = '0 0 12px rgba(0,245,255,0.3)'}
                onMouseLeave={e => e.target.style.boxShadow = 'none'}
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Links */}
          <div className="w-full flex flex-col gap-2">
            {[
              { icon: '✉', label: personal.email, href: `mailto:${personal.email}` },
              { icon: '📞', label: personal.phone, href: `tel:${personal.phone.replace(/\s/g, '')}` },
              { icon: '📍', label: personal.location, href: null },
              { icon: '💼', label: 'LinkedIn Profile', href: personal.linkedin },
            ].map(({ icon, label, href }) => (
              <a
                key={label}
                href={href || '#'}
                className="flex items-center gap-3 text-sm px-3 py-2 rounded-lg transition-all duration-200"
                style={{ color: '#6b7a99', textDecoration: 'none' }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(0,245,255,0.06)'
                  e.currentTarget.style.color = '#00f5ff'
                  e.currentTarget.style.paddingLeft = '1rem'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#6b7a99'
                  e.currentTarget.style.paddingLeft = '0.75rem'
                }}
              >
                <span className="w-5 text-center" style={{ color: '#00f5ff' }}>{icon}</span>
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function SectionHeader({ num, title }) {
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      className="flex items-center gap-4 mb-16"
    >
      <span className="font-mono text-sm tracking-widest opacity-50" style={{ color: '#00f5ff' }}>
        {num}
      </span>
      <h2
        className="font-mono text-2xl md:text-3xl font-bold tracking-widest"
        style={{ color: '#e2e8f0' }}
      >
        {title}
      </h2>
      <div
        className="flex-1 max-w-xs h-px"
        style={{ background: 'linear-gradient(to right, rgba(0,245,255,0.4), transparent)' }}
      />
    </motion.div>
  )
}
