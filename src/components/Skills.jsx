import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skills } from '../data/portfolio'
import { SectionHeader } from './About'

function SkillBar({ name, level, index, inView }) {
  const barRef = useRef(null)

  useEffect(() => {
    if (inView && barRef.current) {
      setTimeout(() => {
        if (barRef.current) barRef.current.style.width = `${level}%`
      }, 200 + index * 80)
    }
  }, [inView, level, index])

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm" style={{ color: '#6b7a99' }}>{name}</span>
        <span className="font-mono text-xs" style={{ color: '#00f5ff' }}>{level}%</span>
      </div>
      <div
        className="h-1 rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      >
        <div
          ref={barRef}
          className="skill-bar-fill"
          style={{ width: 0, transition: `width 1.2s cubic-bezier(0.23,1,0.32,1) ${index * 0.06}s` }}
        />
      </div>
    </div>
  )
}

function SkillCategory({ cat, index }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ borderColor: 'rgba(0,245,255,0.35)', boxShadow: '0 0 30px rgba(0,245,255,0.05)' }}
      className="glass-card rounded-xl p-6"
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="text-xl">{cat.icon}</span>
        <h3
          className="font-mono text-sm tracking-widest uppercase font-semibold"
          style={{ color: '#e2e8f0' }}
        >
          {cat.category}
        </h3>
      </div>
      <div className="flex flex-col gap-4">
        {cat.items.map((item, i) => (
          <SkillBar
            key={item.name}
            name={item.name}
            level={item.level}
            index={i}
            inView={inView}
          />
        ))}
      </div>
    </motion.div>
  )
}

// Floating tech pill cloud
const allTech = [
  'Python', 'PySpark', 'SQL', 'Scala', 'R',
  'Apache Airflow', 'Kafka', 'Spark', 'dbt', 'Great Expectations',
  'LangChain', 'LangGraph', 'RAG', 'GPT-4', 'FinBERT',
  'ChromaDB', 'FAISS', 'PyTorch', 'TensorFlow', 'YOLOv8',
  'AWS', 'Docker', 'Terraform', 'Lambda', 'ECS',
  'Redshift', 'PostgreSQL', 'MongoDB', 'Redis', 'Snowflake',
  'Tableau', 'Power BI', 'Streamlit', 'Grafana',
  'Prometheus', 'CloudWatch', 'GitHub Actions',
]

export default function Skills() {
  return (
    <section id="skills" className="relative z-10" style={{ padding: '6rem 4rem' }}>
      <SectionHeader num="04" title="TECH STACK" />

      {/* Scrolling pill marquee */}
      <div className="overflow-hidden mb-14 relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #050810, transparent)', zIndex: 2 }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #050810, transparent)', zIndex: 2 }}
        />
        <motion.div
          className="flex gap-3 whitespace-nowrap"
          animate={{ x: [0, -1600] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...allTech, ...allTech].map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="font-mono text-sm px-4 py-2 rounded-full flex-shrink-0"
              style={{
                background: 'rgba(0,245,255,0.06)',
                border: '1px solid rgba(0,245,255,0.12)',
                color: '#6b7a99',
              }}
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Skill categories grid */}
      <div
        className="grid gap-5"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}
      >
        {skills.map((cat, i) => (
          <SkillCategory key={cat.category} cat={cat} index={i} />
        ))}
      </div>
    </section>
  )
}
