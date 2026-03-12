import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleCanvas from './components/ParticleCanvas'
import CustomCursor from './components/CustomCursor'

// Page transition wrapper
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] } },
}

// ── HOME PAGE ── All sections on one scrollable page
function HomePage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </motion.div>
  )
}

// ── ABOUT PAGE (standalone) ──
function AboutPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit"
      className="pt-20 min-h-screen relative z-10"
    >
      <About />
      <Footer />
    </motion.div>
  )
}

// ── EXPERIENCE PAGE (standalone) ──
function ExperiencePage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit"
      className="pt-20 min-h-screen relative z-10"
    >
      <Experience />
      <Footer />
    </motion.div>
  )
}

// ── PROJECTS PAGE (standalone) ──
function ProjectsPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit"
      className="pt-20 min-h-screen relative z-10"
    >
      <Projects />
      <Footer />
    </motion.div>
  )
}

// ── SKILLS PAGE (standalone) ──
function SkillsPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit"
      className="pt-20 min-h-screen relative z-10"
    >
      <Skills />
      <Footer />
    </motion.div>
  )
}

// ── CONTACT PAGE (standalone) ──
function ContactPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit"
      className="pt-20 min-h-screen relative z-10"
    >
      <Contact />
      <Footer />
    </motion.div>
  )
}

function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  // Smooth scroll via Lenis
  useEffect(() => {
    let lenis
    ;(async () => {
      try {
        const { default: Lenis } = await import('@studio-freight/lenis')
        lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        })
        const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf) }
        requestAnimationFrame(raf)
      } catch (e) {
        // Lenis not critical
      }
    })()
    return () => lenis?.destroy?.()
  }, [])

  return (
    <BrowserRouter>
      <div className="relative" style={{ background: '#050810', minHeight: '100vh' }}>
        {/* Fixed backgrounds */}
        <MatrixBackground />
        <ParticleCanvas />

        {/* Custom cursor */}
        <CustomCursor />

        {/* Navigation */}
        <Navbar />

        {/* Routes */}
        <AppRoutes />
      </div>
    </BrowserRouter>
  )
}

// Matrix rain background
function MatrixBackground() {
  useEffect(() => {
    const canvas = document.getElementById('matrix-canvas')
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const chars = '01アイウエオカキクケコサシスセソタチツテト∑∫∂√∇∆ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const fontSize = 13
    const cols = Math.floor(window.innerWidth / fontSize)
    const drops = Array(cols).fill(1)

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 8, 16, 0.04)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(0, 245, 255, 0.45)'
      ctx.font = `${fontSize}px JetBrains Mono, monospace`

      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * fontSize, y * fontSize)
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0
        else drops[i]++
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <canvas
      id="matrix-canvas"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0, opacity: 0.05 }}
    />
  )
}
