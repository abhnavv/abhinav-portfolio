import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Download, Globe2, CheckCircle2, Cpu } from 'lucide-react';

function AnimatedCounter({ target, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;
      setDisplay(current);
      if (progress < 1) requestAnimationFrame(step);
    };
    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 7.9, decimals: 1, suffix: '', label: 'B.Tech CSE CGPA' },
  { value: 8.76, decimals: 2, suffix: '', label: 'Diploma CGPA' },
  { value: 6, decimals: 0, suffix: '+', label: 'Years in Computing' },
  { value: 4, decimals: 0, suffix: '', label: 'Languages Spoken' },
];

const softSkills = ['Problem Solving', 'Team Collaboration', 'Adaptability', 'Clean Code'];
const spokenLanguages = ['English', 'Malayalam', 'Hindi', 'Tamil'];
const focusAreas = [
  'Full-Stack Web (MERN / MEAN / Next.js)',
  'AI / ML & Generative AI',
  'REST APIs & FastAPI',
  '3D Digital Twins (Three.js)',
  'Docker & Cloud Deployment',
];

export default function About() {
  return (
    <section
      id="about"
      className="section-container"
      style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4rem', marginTop: '60px', padding: '100px 5%' }}
    >
      {/* Top Split Section */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3.5rem', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ flex: '1.15 1 480px' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}
          >
            <span style={{ width: '28px', height: '2px', background: 'var(--accent-blue)' }} />
            <span
              style={{
                color: 'var(--accent-blue)',
                letterSpacing: '2.5px',
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              About Me
            </span>
          </motion.div>

          <motion.h2
            className="display-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.08, marginBottom: '1.8rem', letterSpacing: '-1px' }}
          >
            Driven by curiosity.
            <br />
            <span className="gradient-text-animated">Focused on impact.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            style={{ color: 'var(--text-muted)', fontSize: '1.08rem', lineHeight: 1.75, marginBottom: '2rem' }}
          >
            B.Tech CSE graduate (2026) with a Diploma in Computer Engineering and hands-on experience in full-stack development and Machine Learning applications. Skilled in React.js, Angular, Next.js, Node.js, Express.js, Python, and JavaScript, with experience across PostgreSQL, MongoDB, MySQL, and Firebase. Experienced in REST API development, ML model development through SHIELD, and Generative AI integration.
          </motion.p>

          {/* Soft Skills Checkmarks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem', marginBottom: '2.4rem' }}
          >
            {softSkills.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.25 + idx * 0.07 }}
                whileHover={{ x: 5 }}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#e2e8f0', fontWeight: 500, fontSize: '0.96rem' }}
              >
                <CheckCircle2 size={17} color="var(--accent-cyan)" />
                <span>{item}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.a
            href="/ABHINAV_PK_Resume.pdf"
            download="ABHINAV_PK_Resume.pdf"
            className="glass-panel btn-shimmer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '13px 26px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.95rem',
              fontWeight: 600,
              borderRadius: '12px',
            }}
          >
            Download Resume <Download size={16} />
          </motion.a>
        </div>

        {/* Right Bento Cards */}
        <div style={{ flex: '0.95 1 400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-panel"
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.08, type: 'spring', stiffness: 150 }}
                whileHover={{ y: -5, borderColor: 'rgba(59, 130, 246, 0.5)' }}
                style={{ padding: '1.4rem 1.3rem' }}
              >
                <div
                  className="gradient-text-animated"
                  style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: "'Outfit', sans-serif", lineHeight: 1.1, marginBottom: '0.35rem' }}
                >
                  <AnimatedCounter target={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem', fontWeight: 500 }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Focus Areas Card */}
          <motion.div
            className="glass-panel"
            style={{ padding: '1.8rem' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -4 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.1rem', color: '#e2e8f0', fontWeight: 600 }}>
              <Cpu size={18} color="var(--accent-blue)" />
              <span>Core Focus Areas</span>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {focusAreas.map((item, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.06, borderColor: 'var(--accent-blue)', color: '#fff' }}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-light)',
                    padding: '7px 14px',
                    borderRadius: '10px',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                    transition: 'border-color 0.2s, color 0.2s',
                    cursor: 'default',
                  }}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Spoken Languages Card */}
          <motion.div
            className="glass-panel"
            style={{ padding: '1.6rem 1.8rem' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -4 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e2e8f0', fontWeight: 600 }}>
                <Globe2 size={18} color="var(--accent-cyan)" />
                <span>Spoken Languages</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {spokenLanguages.map((lang) => (
                  <motion.span
                    key={lang}
                    whileHover={{ scale: 1.08 }}
                    style={{
                      background: 'rgba(6, 182, 212, 0.08)',
                      border: '1px solid rgba(6, 182, 212, 0.22)',
                      color: '#67e8f9',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                    }}
                  >
                    {lang}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
