import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { personal } from '../data/portfolio'
import { SectionHeader } from './About'

const terminalLines = [
  { prompt: '$', cmd: 'whoami', output: 'siddarth_gullipalli', color: '#6b7a99', delay: 200 },
  { prompt: '$', cmd: 'cat skills.txt', output: 'Data Engineering · AI/ML · Cloud · ETL · RAG · Agents', color: '#6b7a99', delay: 800 },
  { prompt: '$', cmd: 'cat availability.txt', output: '✓ AVAILABLE FOR HIRE (Full-Time)', color: '#00ff88', delay: 1400 },
  { prompt: '$', cmd: 'cat location.txt', output: '📍 San Jose, CA — Open to US Remote/On-site', color: '#6b7a99', delay: 2000 },
  { prompt: '$', cmd: 'echo "Let\'s build something!"', output: "Let's build something amazing together! →", color: '#b347ea', delay: 2600 },
]

function AnimatedTerminal() {
  const [visible, setVisible] = useState([])
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  useEffect(() => {
    if (!inView) return
    terminalLines.forEach((line) => {
      setTimeout(() => {
        setVisible(v => [...v, line])
      }, line.delay)
    })
  }, [inView])

  return (
    <div ref={ref} className="terminal-window">
      <div className="terminal-titlebar">
        <span className="terminal-dot" style={{ background: '#ff5f56' }} />
        <span className="terminal-dot" style={{ background: '#ffbd2e' }} />
        <span className="terminal-dot" style={{ background: '#27c93f' }} />
        <span className="font-mono text-xs mx-auto" style={{ color: '#6b7a99' }}>contact.sh</span>
      </div>
      <div className="p-6 flex flex-col gap-3" style={{ minHeight: 280 }}>
        {visible.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold" style={{ color: '#00ff88' }}>{line.prompt}</span>
              <span className="font-mono text-sm" style={{ color: '#00f5ff' }}>{line.cmd}</span>
            </div>
            <div className="font-mono text-sm pl-4 mt-1" style={{ color: line.color }}>
              {line.output}
            </div>
          </motion.div>
        ))}
        {visible.length < terminalLines.length && (
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold" style={{ color: '#00ff88' }}>$</span>
            <span className="cursor-blink" style={{ color: '#00f5ff', fontFamily: 'JetBrains Mono, monospace' }}>█</span>
          </div>
        )}
      </div>
    </div>
  )
}

const contactItems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.38 2 2 0 0 1 3.58 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.97-1.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: personal.phone,
    href: `tel:${personal.phone.replace(/\s/g, '')}`,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Location',
    value: personal.location,
    href: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    label: 'LinkedIn',
    value: 'linkedin.com/in/siddarth-gullipalli',
    href: personal.linkedin,
  },
]

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="contact" className="relative z-10" style={{ padding: '6rem 4rem 4rem' }}>
      <SectionHeader num="05" title="CONTACT" />

      <div ref={ref} className="grid gap-16" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <h3
            className="text-3xl md:text-4xl font-bold leading-tight mb-4"
            style={{ color: '#e2e8f0' }}
          >
            Let's build something{' '}
            <span className="text-glow-cyan">extraordinary</span>
          </h3>
          <p className="mb-8 leading-relaxed" style={{ color: '#6b7a99' }}>
            I'm actively seeking full-time roles in{' '}
            <strong style={{ color: '#e2e8f0' }}>Data Engineering</strong>,{' '}
            <strong style={{ color: '#e2e8f0' }}>ML Engineering</strong>, and{' '}
            <strong style={{ color: '#e2e8f0' }}>AI/ML Systems</strong>. Open to remote,
            hybrid, and on-site positions across the US.
          </p>

          <div className="flex flex-col gap-3">
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.6 }}
                whileHover={{ x: 6 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="flex items-center gap-4 p-4 rounded-xl glass-card"
                    style={{ textDecoration: 'none', transition: 'all 0.3s ease' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,245,255,0.04)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(10,16,32,0.85)'}
                  >
                    <ContactIcon>{item.icon}</ContactIcon>
                    <div>
                      <div className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: '#6b7a99' }}>
                        {item.label}
                      </div>
                      <div className="text-sm" style={{ color: '#e2e8f0' }}>{item.value}</div>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-xl glass-card">
                    <ContactIcon>{item.icon}</ContactIcon>
                    <div>
                      <div className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: '#6b7a99' }}>
                        {item.label}
                      </div>
                      <div className="text-sm" style={{ color: '#e2e8f0' }}>{item.value}</div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
          className="flex flex-col gap-5"
        >
          <AnimatedTerminal />

          <motion.a
            href={`mailto:${personal.email}`}
            whileHover={{ y: -3, boxShadow: '0 10px 40px rgba(0,245,255,0.2)' }}
            className="flex items-center justify-between w-full p-5 rounded-xl no-underline"
            style={{
              background: 'linear-gradient(135deg, rgba(0,245,255,0.1), rgba(179,71,234,0.1))',
              border: '1px solid rgba(0,245,255,0.3)',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
            }}
          >
            <span
              className="font-mono text-sm font-bold tracking-widest"
              style={{ color: '#00f5ff' }}
            >
              SEND A MESSAGE
            </span>
            <motion.span
              whileHover={{ x: 6 }}
              style={{ color: '#00f5ff', fontSize: '1.2rem' }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

function ContactIcon({ children }) {
  return (
    <div
      className="w-11 h-11 flex items-center justify-center rounded-lg flex-shrink-0"
      style={{
        background: 'rgba(0,245,255,0.08)',
        border: '1px solid rgba(0,245,255,0.15)',
        color: '#00f5ff',
      }}
    >
      {children}
    </div>
  )
}
