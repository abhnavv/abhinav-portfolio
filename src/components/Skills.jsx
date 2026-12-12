import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layers,
  Database,
  Cpu,
  Wrench,
  Cloud,
  Terminal,
  Box,
  Sparkles,
  Server,
  LayoutGrid,
  Braces,
} from 'lucide-react';

const categories = ['All', 'Languages', 'Frontend & UI', 'Backend & ML', 'Databases', 'Tools & Cloud'];

const skillsData = [
  // Languages
  { name: 'JavaScript', category: 'Languages', color: '#F7DF1E', icon: <Braces size={24} /> },
  { name: 'TypeScript', category: 'Languages', color: '#3178C6', icon: <Code2 size={24} /> },
  { name: 'Python', category: 'Languages', color: '#3776AB', icon: <Terminal size={24} /> },
  { name: 'C++', category: 'Languages', color: '#00599C', icon: <Cpu size={24} /> },
  { name: 'C', category: 'Languages', color: '#A8B9CC', icon: <Code2 size={24} /> },

  // Frontend & UI
  { name: 'React.js', category: 'Frontend & UI', color: '#61DAFB', icon: <Code2 size={24} /> },
  { name: 'Next.js', category: 'Frontend & UI', color: '#ffffff', icon: <Layers size={24} /> },
  { name: 'Angular', category: 'Frontend & UI', color: '#DD0031', icon: <LayoutGrid size={24} /> },
  { name: 'Tailwind CSS', category: 'Frontend & UI', color: '#38BDF8', icon: <Sparkles size={24} /> },
  { name: 'Bootstrap', category: 'Frontend & UI', color: '#7952B3', icon: <LayoutGrid size={24} /> },
  { name: 'Three.js', category: 'Frontend & UI', color: '#22d3ee', icon: <Box size={24} /> },
  { name: 'Recharts', category: 'Frontend & UI', color: '#22c55e', icon: <Layers size={24} /> },

  // Backend & ML
  { name: 'Node.js', category: 'Backend & ML', color: '#339933', icon: <Server size={24} /> },
  { name: 'Express.js', category: 'Backend & ML', color: '#e2e8f0', icon: <Cpu size={24} /> },
  { name: 'FastAPI', category: 'Backend & ML', color: '#009688', icon: <Server size={24} /> },
  { name: 'REST APIs', category: 'Backend & ML', color: '#3b82f6', icon: <Layers size={24} /> },
  { name: 'Docker', category: 'Backend & ML', color: '#2496ED', icon: <Box size={24} /> },
  { name: 'LSTM / ML', category: 'Backend & ML', color: '#a855f7', icon: <Cpu size={24} /> },
  { name: 'Gemini API', category: 'Backend & ML', color: '#60a5fa', icon: <Sparkles size={24} /> },

  // Databases
  { name: 'MongoDB', category: 'Databases', color: '#47A248', icon: <Database size={24} /> },
  { name: 'PostgreSQL', category: 'Databases', color: '#4169E1', icon: <Database size={24} /> },
  { name: 'MySQL', category: 'Databases', color: '#4479A1', icon: <Database size={24} /> },
  { name: 'Firebase', category: 'Databases', color: '#FFCA28', icon: <Database size={24} /> },

  // Tools & Cloud
  { name: 'Git / GitHub', category: 'Tools & Cloud', color: '#F05032', icon: <Wrench size={24} /> },
  { name: 'Postman', category: 'Tools & Cloud', color: '#FF6C37', icon: <Wrench size={24} /> },
  { name: 'VS Code', category: 'Tools & Cloud', color: '#007ACC', icon: <Code2 size={24} /> },
  { name: 'Claude', category: 'Tools & Cloud', color: '#D97757', icon: <Sparkles size={24} /> },
  { name: 'Codex', category: 'Tools & Cloud', color: '#10a37f', icon: <Terminal size={24} /> },
  { name: 'Antigravity', category: 'Tools & Cloud', color: '#38bdf8', icon: <Sparkles size={24} /> },
  { name: 'Vercel', category: 'Tools & Cloud', color: '#ffffff', icon: <Cloud size={24} /> },
  { name: 'Render', category: 'Tools & Cloud', color: '#46E3B7', icon: <Cloud size={24} /> },
  { name: 'Netlify', category: 'Tools & Cloud', color: '#00C7B7', icon: <Cloud size={24} /> },
  { name: 'Neon', category: 'Tools & Cloud', color: '#00E599', icon: <Database size={24} /> },
];

const marqueeRow1 = [
  'React.js', 'Next.js', 'Angular', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Three.js', 'Recharts',
];

const marqueeRow2 = [
  'MongoDB', 'PostgreSQL', 'Neon', 'MySQL', 'Firebase', 'Docker', 'REST APIs', 'Gemini API', 'Git & GitHub', 'Postman', 'Vercel', 'Render', 'Netlify',
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="section-container"
      style={{ width: '100%', padding: '100px 5%', marginTop: '60px', overflow: 'hidden' }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '1.2rem' }}
        >
          <div style={{ width: '30px', height: '2px', background: 'var(--accent-blue)' }} />
          <span
            style={{
              color: 'var(--accent-blue)',
              letterSpacing: '3px',
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              fontWeight: 700,
              fontFamily: 'Outfit',
            }}
          >
            Tech Stack
          </span>
          <div style={{ width: '30px', height: '2px', background: 'var(--accent-blue)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="section-title"
          style={{ marginBottom: '1rem' }}
        >
          Tools &amp; Technologies
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto' }}
        >
          End-to-end engineering toolkit spanning modern frontend frameworks, scalable backends, SQL/NoSQL databases, AI tooling, and cloud platforms.
        </motion.p>
      </div>

      {/* Dual Infinite Marquee Ribbon */}
      <div
        className="marquee-wrapper"
        style={{
          maxWidth: '1200px',
          margin: '0 auto 3.5rem',
          overflow: 'hidden',
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div className="marquee-track-left" style={{ gap: '12px' }}>
          {[...marqueeRow1, ...marqueeRow1].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border: '1px solid rgba(59, 130, 246, 0.22)',
                background: 'rgba(59, 130, 246, 0.07)',
                color: '#cbd5e1',
                fontSize: '0.85rem',
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="marquee-track-right" style={{ gap: '12px' }}>
          {[...marqueeRow2, ...marqueeRow2].map((item, idx) => (
            <span
              key={`r2-${idx}`}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border: '1px solid rgba(6, 182, 212, 0.22)',
                background: 'rgba(6, 182, 212, 0.06)',
                color: '#cbd5e1',
                fontSize: '0.85rem',
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          maxWidth: '900px',
          margin: '0 auto 3rem',
        }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                position: 'relative',
                padding: '10px 20px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'rgba(15, 15, 22, 0.6)',
                color: isActive ? '#fff' : 'var(--text-muted)',
                fontSize: '0.88rem',
                fontWeight: 600,
                fontFamily: "'Outfit', sans-serif",
                cursor: 'pointer',
                transition: 'color 0.25s',
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="activeSkillTab"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                    boxShadow: '0 6px 20px rgba(59, 130, 246, 0.35)',
                    zIndex: 0,
                  }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Filterable Skills Grid */}
      <motion.div
        layout
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: '1.15rem',
          maxWidth: '1120px',
          margin: '0 auto',
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              className="glass-panel"
              initial={{ opacity: 0, scale: 0.86, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{
                duration: 0.32,
                delay: Math.min(index * 0.025, 0.3),
                type: 'spring',
                stiffness: 200,
                damping: 20,
              }}
              whileHover={{
                y: -8,
                scale: 1.04,
                borderColor: `${skill.color}88`,
                boxShadow: `0 16px 35px ${skill.color}22`,
              }}
              style={{
                padding: '1.5rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.85rem',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                transition={{ duration: 0.45 }}
                style={{
                  padding: '13px',
                  background: `${skill.color}14`,
                  borderRadius: '14px',
                  border: `1px solid ${skill.color}30`,
                  color: skill.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {skill.icon}
              </motion.div>
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '0.96rem', fontWeight: 600, color: '#f1f5f9', marginBottom: '2px' }}>
                  {skill.name}
                </h3>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', opacity: 0.8 }}>
                  {skill.category}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
