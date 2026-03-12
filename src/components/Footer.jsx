import { motion } from 'framer-motion'
import { personal } from '../data/portfolio'

export default function Footer() {
  return (
    <footer
      className="relative z-10 py-8"
      style={{ borderTop: '1px solid rgba(0,245,255,0.08)', background: 'rgba(5,8,16,0.8)' }}
    >
      <div className="flex items-center justify-between px-16 flex-wrap gap-4">
        <div className="font-mono text-lg font-bold">
          <span style={{ color: '#b347ea' }}>[</span>
          <span className="text-glow-cyan">SG</span>
          <span style={{ color: '#b347ea' }}>]</span>
        </div>
        <p className="text-sm" style={{ color: '#6b7a99' }}>
          Built with React · Three.js · Framer Motion · Venkata Siddarth Gullipalli © 2025
        </p>
        <div className="flex gap-6">
          {[
            { label: 'Email', href: `mailto:${personal.email}` },
            { label: 'LinkedIn', href: personal.linkedin },
            { label: '↑ Top', href: '#home', onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
          ].map(({ label, href, onClick }) => (
            <a
              key={label}
              href={href}
              onClick={onClick}
              className="font-mono text-xs tracking-wide transition-colors duration-200"
              style={{ color: '#6b7a99', textDecoration: 'none' }}
              onMouseEnter={e => e.target.style.color = '#00f5ff'}
              onMouseLeave={e => e.target.style.color = '#6b7a99'}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
