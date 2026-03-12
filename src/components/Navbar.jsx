import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'

const links = [
  { label: 'HOME', path: '/', section: 'home' },
  { label: 'ABOUT', path: '/about', section: 'about' },
  { label: 'EXPERIENCE', path: '/experience', section: 'experience' },
  { label: 'PROJECTS', path: '/projects', section: 'projects' },
  { label: 'SKILLS', path: '/skills', section: 'skills' },
  { label: 'CONTACT', path: '/contact', section: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      if (!isHome) return
      links.forEach(l => {
        const el = document.getElementById(l.section)
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.top <= 140 && rect.bottom >= 140) setActive(l.section)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  useEffect(() => {
    const match = links.find(l => l.path === location.pathname)
    if (match) setActive(match.section)
    if (location.pathname === '/') setActive('home')
  }, [location.pathname])

  const handleNav = (link) => {
    setMobileOpen(false)
    if (isHome) {
      const el = document.getElementById(link.section)
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); setActive(link.section); return }
    }
    if (link.path === '/') {
      navigate('/')
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100)
    } else {
      navigate(link.path)
    }
  }

  const isActive = (link) => active === link.section

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-10"
        style={{
          height: scrolled ? 58 : 68,
          background: scrolled ? 'rgba(5,8,16,0.97)' : 'rgba(5,8,16,0.7)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${scrolled ? 'rgba(0,245,255,0.2)' : 'rgba(0,245,255,0.08)'}`,
          transition: 'height 0.3s, background 0.3s, border-color 0.3s',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => handleNav(links[0])}
          className="font-mono text-xl font-bold bg-transparent border-0"
          style={{ cursor: 'pointer' }}
        >
          <span style={{ color: '#b347ea' }}>[</span>
          <span className="text-glow-cyan">SG</span>
          <span style={{ color: '#b347ea' }}>]</span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          {links.map(l => (
            <li key={l.label}>
              <button
                onClick={() => handleNav(l)}
                className="font-mono text-xs tracking-widest transition-colors duration-200 relative bg-transparent border-0"
                style={{ color: isActive(l) ? '#00f5ff' : '#6b7a99', cursor: 'pointer' }}
              >
                {l.label}
                <span
                  className="absolute h-px transition-all duration-300"
                  style={{
                    bottom: -3, left: 0,
                    width: isActive(l) ? '100%' : '0%',
                    background: '#00f5ff',
                    boxShadow: '0 0 8px #00f5ff',
                  }}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* Status */}
        <div className="hidden md:flex items-center gap-2 font-mono text-xs tracking-widest" style={{ color: '#00ff88' }}>
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: '#00ff88', boxShadow: '0 0 8px #00ff88', animation: 'pulse 2s ease-in-out infinite' }}
          />
          AVAILABLE FOR HIRE
        </div>

        {/* Hamburger */}
        <button
          className="flex md:hidden flex-col gap-[5px] p-1 bg-transparent border-0"
          onClick={() => setMobileOpen(v => !v)}
          style={{ cursor: 'pointer' }}
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              className="block w-6 rounded"
              style={{ height: 2, background: '#00f5ff' }}
              animate={mobileOpen
                ? i === 0 ? { rotate: 45, y: 7 } : i === 2 ? { rotate: -45, y: -7 } : { opacity: 0 }
                : { rotate: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 0.3 }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[99] flex items-center justify-center"
            style={{ background: 'rgba(5,8,16,0.97)', backdropFilter: 'blur(20px)' }}
          >
            <ul className="flex flex-col gap-8 text-center list-none m-0 p-0">
              {links.map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <button
                    onClick={() => handleNav(l)}
                    className="font-mono text-2xl tracking-widest transition-colors duration-200 bg-transparent border-0"
                    style={{ color: isActive(l) ? '#00f5ff' : '#6b7a99', cursor: 'pointer' }}
                  >
                    {l.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
