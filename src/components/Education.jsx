import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const educationData = [
  {
    degree: 'Bachelor of Technology in Computer Science & Engineering',
    institution: 'Govt. Engineering College Wayanad, Kerala · Lateral Entry',
    period: '2023 – 2026',
    score: 'CGPA: 7.9',
    details:
      'Completed B.Tech CSE with strong foundations in full-stack engineering, REST APIs, database systems, and AI/ML application development including SHIELD.',
    icon: <GraduationCap size={22} />,
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Seethi Sahib Memorial Polytechnic College, Tirur, Kerala',
    period: '2020 – 2023',
    score: 'CGPA: 8.76',
    details:
      'Built core computing expertise in data structures, object-oriented programming, database management, operating systems, and software fundamentals.',
    icon: <BookOpen size={22} />,
  },
];

export default function Education() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      ref={containerRef}
      className="section-container"
      style={{ width: '100%', padding: '100px 5%', marginTop: '60px' }}
    >
      {/* Title & Description */}
      <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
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
            Education
          </span>
          <div style={{ width: '30px', height: '2px', background: 'var(--accent-blue)' }} />
        </motion.div>

        <motion.h2
          className="display-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          style={{
            marginBottom: '1.3rem',
            fontSize: '4.6rem',
            lineHeight: 1.05,
            letterSpacing: '-1px',
            fontFamily: "'Playfair Display', serif",
          }}
        >
          <span style={{ fontWeight: 800, fontStyle: 'italic', color: '#fff' }}>6 Years of</span>
          <br />
          <span className="gradient-text-animated" style={{ fontWeight: 900, fontStyle: 'italic' }}>
            Engineering
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '640px', margin: '0 auto' }}
        >
          A continuous 2020–2026 engineering trajectory from Computer Engineering Diploma to B.Tech in Computer Science &amp; Engineering.
        </motion.p>
      </div>

      <div style={{ position: 'relative', maxWidth: '880px', margin: '0 auto', padding: '20px 0' }}>
        {/* Background Track */}
        <div
          style={{
            position: 'absolute',
            left: '29px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'rgba(255,255,255,0.06)',
          }}
        />
        {/* Scroll-Driven Glowing Line */}
        <motion.div
          style={{
            position: 'absolute',
            left: '29px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(to bottom, var(--accent-blue), var(--accent-cyan), transparent)',
            transformOrigin: 'top',
            scaleY: lineScale,
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {educationData.map((item, index) => (
            <div key={index} style={{ display: 'flex', gap: '28px', position: 'relative' }}>
              {/* Timeline dot with icon */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ type: 'spring', stiffness: 200, delay: index * 0.15 }}
                whileHover={{ scale: 1.12, rotate: 8 }}
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: '#080b14',
                  border: '2px solid var(--accent-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                  boxShadow: '0 0 18px rgba(59, 130, 246, 0.4)',
                  flexShrink: 0,
                }}
              >
                <div style={{ color: 'var(--accent-blue)' }}>{item.icon}</div>
              </motion.div>

              {/* Timeline Card */}
              <motion.div
                className="glass-panel"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 105, delay: index * 0.1 }}
                whileHover={{
                  y: -6,
                  scale: 1.015,
                  borderColor: 'rgba(59, 130, 246, 0.5)',
                  boxShadow: '0 22px 50px rgba(59, 130, 246, 0.14)',
                }}
                style={{
                  flex: 1,
                  padding: '2.3rem',
                  position: 'relative',
                  cursor: 'default',
                  overflow: 'hidden',
                }}
              >
                {/* Visual Accent Indicator */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '15%',
                    bottom: '15%',
                    width: '4px',
                    background: 'linear-gradient(to bottom, var(--accent-blue), var(--accent-cyan))',
                    borderRadius: '0 4px 4px 0',
                  }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px', marginBottom: '1.1rem' }}>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.38rem',
                        fontWeight: 700,
                        marginBottom: '0.4rem',
                        color: '#fff',
                        fontFamily: "'Outfit', sans-serif",
                        letterSpacing: '-0.3px',
                      }}
                    >
                      {item.degree}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', fontWeight: 500 }}>{item.institution}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '7px' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.84rem',
                        background: 'rgba(59, 130, 246, 0.12)',
                        color: '#60a5fa',
                        padding: '4px 12px',
                        borderRadius: '30px',
                        fontWeight: 600,
                      }}
                    >
                      <Calendar size={12} /> {item.period}
                    </span>
                    <motion.span
                      whileHover={{ scale: 1.06 }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.84rem',
                        background: 'rgba(245, 158, 11, 0.1)',
                        color: '#fbbf24',
                        border: '1px solid rgba(245, 158, 11, 0.25)',
                        padding: '4px 12px',
                        borderRadius: '30px',
                        fontWeight: 600,
                      }}
                    >
                      <Award size={12} color="#fbbf24" /> {item.score}
                    </motion.span>
                  </div>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.65 }}>{item.details}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
