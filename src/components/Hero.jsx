import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Typed from 'typed.js'
import { personal, stats } from '../data/portfolio'
import HeroScene from './HeroScene'

function CountUp({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const duration = 1800
        const step = (timestamp) => {
          if (!start) start = timestamp
          const progress = Math.min((timestamp - start) / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(ease * target))
          if (progress < 1) requestAnimationFrame(step)
          else setCount(target)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="text-glow-cyan font-mono text-3xl font-bold">
      {count}{suffix}
    </span>
  )
}

const heroCode = `class SiddarthGullipalli:
    """Data Engineer & AI/ML Engineer"""

    def __init__(self):
        self.location = "San Jose, CA"
        self.education = "MS Data Analytics @ SJSU"
        self.skills = {
            "data_eng": ["Airflow", "Kafka", "Spark"],
            "ai_ml":    ["LangGraph", "RAG", "GPT-4"],
            "cloud":    ["AWS", "Docker", "Terraform"],
        }
        self.status = "🟢 AVAILABLE FOR HIRE"

    def impact(self):
        return {
            "pipelines": "15+ production ETL/ELT",
            "transactions": "50K+ daily processed",
            "rag_accuracy": "100% retrieval",
            "mttr_reduction": "75% with AI agents",
        }`

export default function Hero() {
  const typedRef = useRef(null)
  const codeRef = useRef(null)

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: personal.roles,
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 1800,
      loop: true,
      showCursor: false,
    })
    return () => typed.destroy()
  }, [])

  // Typewriter for code block
  useEffect(() => {
    if (!codeRef.current) return
    const lines = heroCode.split('\n')
    let lineIdx = 0, charIdx = 0
    let timeout
    const type = () => {
      if (lineIdx >= lines.length) return
      const currentLine = lines[lineIdx]
      if (charIdx <= currentLine.length) {
        codeRef.current.textContent =
          lines.slice(0, lineIdx).join('\n') +
          (lineIdx > 0 ? '\n' : '') +
          currentLine.slice(0, charIdx)
        charIdx++
        timeout = setTimeout(type, 18)
      } else {
        lineIdx++
        charIdx = 0
        timeout = setTimeout(type, 40)
      }
    }
    const delay = setTimeout(type, 800)
    return () => { clearTimeout(delay); clearTimeout(timeout) }
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-between overflow-hidden"
      style={{ padding: '0 4rem', paddingTop: '80px', zIndex: 10 }}
    >
      {/* 3D Background */}
      <HeroScene />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,245,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.025) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          zIndex: 2,
        }}
      />

      {/* Left Content */}
      <div className="relative z-10 flex-1 max-w-2xl" style={{ paddingRight: '2rem' }}>
        {/* Terminal greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="font-mono text-sm mb-6 flex items-center gap-2"
        >
          <span style={{ color: '#b347ea' }}>~/portfolio $</span>
          <span style={{ color: '#00f5ff' }}>whoami</span>
          <span className="cursor-blink" style={{ color: '#00f5ff' }}>█</span>
        </motion.div>

        {/* Name with glitch */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="font-sans font-black leading-none mb-4"
          style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', letterSpacing: '-0.02em' }}
        >
          <GlitchText text="SIDDARTH" color="#00f5ff" />
          <br />
          <span style={{ color: '#e2e8f0' }}>GULLIPALLI</span>
        </motion.h1>

        {/* Typed role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="font-mono text-lg mb-4"
          style={{ color: '#6b7a99' }}
        >
          <span>// I build </span>
          <span ref={typedRef} style={{ color: '#00ff88', fontWeight: 600 }} />
          <span className="cursor-blink" style={{ color: '#00ff88' }}>|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-base mb-8"
          style={{ color: '#6b7a99', lineHeight: 1.8 }}
        >
          MS Data Analytics @ <strong style={{ color: '#e2e8f0' }}>San Jose State University</strong>
          <br />
          Data Engineer · AI/ML Engineer · Full-Stack Data Scientist
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="flex gap-6 mb-10 flex-wrap"
        >
          {stats.map((s) => (
            <div key={s.label} className="relative pl-3">
              <div
                className="absolute left-0 top-1 bottom-1 w-0.5 rounded"
                style={{ background: '#00f5ff', boxShadow: '0 0 8px rgba(0,245,255,0.5)' }}
              />
              <div>
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <div
                className="font-mono text-xs tracking-widest mt-0.5"
                style={{ color: '#6b7a99' }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="flex gap-4 flex-wrap"
        >
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-mono text-xs tracking-widest px-6 py-3 font-bold transition-all duration-300"
            style={{
              background: '#00f5ff',
              color: '#050810',
              borderRadius: 4,
              boxShadow: '0 0 30px rgba(0,245,255,0.3)',
            }}
            onMouseEnter={e => { e.target.style.boxShadow = '0 0 50px rgba(0,245,255,0.6)'; e.target.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.target.style.boxShadow = '0 0 30px rgba(0,245,255,0.3)'; e.target.style.transform = 'translateY(0)' }}
          >
            VIEW PROJECTS
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-mono text-xs tracking-widest px-6 py-3 transition-all duration-300"
            style={{
              border: '1px solid #00f5ff',
              color: '#00f5ff',
              background: 'transparent',
              borderRadius: 4,
            }}
            onMouseEnter={e => { e.target.style.background = 'rgba(0,245,255,0.1)'; e.target.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.transform = 'translateY(0)' }}
          >
            HIRE ME
          </button>
          <a
            href={`mailto:${personal.email}`}
            className="font-mono text-xs tracking-wide px-4 py-3 transition-all duration-300"
            style={{
              border: '1px solid rgba(0,245,255,0.15)',
              color: '#6b7a99',
              borderRadius: 4,
            }}
            onMouseEnter={e => { e.target.style.color = '#00f5ff'; e.target.style.borderColor = 'rgba(0,245,255,0.4)' }}
            onMouseLeave={e => { e.target.style.color = '#6b7a99'; e.target.style.borderColor = 'rgba(0,245,255,0.15)' }}
          >
            {personal.email}
          </a>
        </motion.div>
      </div>

      {/* Right: Code Window */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 1, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 hidden lg:block"
        style={{ width: 440 }}
      >
        <div
          className="terminal-window"
          style={{
            boxShadow: '0 0 40px rgba(0,245,255,0.06), 0 30px 80px rgba(0,0,0,0.5)',
          }}
        >
          <div className="terminal-titlebar">
            <span className="terminal-dot" style={{ background: '#ff5f56' }} />
            <span className="terminal-dot" style={{ background: '#ffbd2e' }} />
            <span className="terminal-dot" style={{ background: '#27c93f' }} />
            <span className="font-mono text-xs mx-auto" style={{ color: '#6b7a99' }}>siddarth.py</span>
          </div>
          <div className="p-6">
            <pre
              ref={codeRef}
              className="font-mono text-xs leading-relaxed"
              style={{
                color: '#6b7a99',
                minHeight: 280,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            />
          </div>
        </div>

        {/* Floating badges */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-4 -right-4 font-mono text-xs px-3 py-1.5 rounded"
          style={{
            background: 'rgba(0,255,136,0.1)',
            border: '1px solid rgba(0,255,136,0.3)',
            color: '#00ff88',
            backdropFilter: 'blur(10px)',
          }}
        >
          🟢 Available Now
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-4 -left-4 font-mono text-xs px-3 py-1.5 rounded"
          style={{
            background: 'rgba(0,245,255,0.1)',
            border: '1px solid rgba(0,245,255,0.3)',
            color: '#00f5ff',
            backdropFilter: 'blur(10px)',
          }}
        >
          ⚡ Open to Full-Time
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-xs tracking-widest z-10"
        style={{ color: '#6b7a99' }}
      >
        <motion.div
          animate={{ height: [50, 30, 50] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px bg-gradient-to-b from-cyan-400 to-transparent"
          style={{ boxShadow: '0 0 6px rgba(0,245,255,0.5)' }}
        />
        <span>SCROLL</span>
      </motion.div>
    </section>
  )
}

function GlitchText({ text, color }) {
  return (
    <span className="relative inline-block" style={{ color }}>
      <span
        className="absolute top-0 left-0"
        style={{
          color: '#b347ea',
          animation: 'glitch-clip-1 4s infinite',
          textShadow: `0 0 30px ${color}`,
        }}
        aria-hidden
      >
        {text}
      </span>
      <span
        className="absolute top-0 left-0"
        style={{
          color: '#00ff88',
          animation: 'glitch-clip-2 4s infinite',
        }}
        aria-hidden
      >
        {text}
      </span>
      <span style={{ textShadow: `0 0 40px ${color}80, 0 0 80px ${color}30` }}>
        {text}
      </span>
    </span>
  )
}
