import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Sparkles, ArrowRight } from 'lucide-react';

const experiences = [
  {
    role: 'Full Stack Development (MERN, Angular and Next.js)',
    badge: 'Intern',
    company: 'Luminar Technolab',
    location: 'Calicut, Kerala',
    period: 'June 2026 – Present',
    isCurrent: true,
    highlights: [
      'Gained hands-on experience in full-stack web development using the MERN, MEAN, and Next.js technologies.',
      'Developed responsive user interfaces using React.js, Angular, JavaScript, HTML, Bootstrap, and Tailwind CSS.',
      'Built RESTful APIs and integrated backend services using Node.js, Express.js, and MongoDB.',
      'Worked with Google OAuth authentication, secure login workflows, and Generative AI integration using Gemini API in web applications.',
    ],
    tech: ['MERN Stack', 'MEAN Stack', 'Angular', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Google OAuth', 'Gemini API'],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-container"
      style={{ width: '100%', padding: '100px 5%', marginTop: '60px' }}
    >
      {/* Header */}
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
            Experience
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
            marginBottom: '1.2rem',
            fontSize: '4.5rem',
            lineHeight: 1.05,
            letterSpacing: '-1px',
            fontFamily: "'Playfair Display', serif",
          }}
        >
          <span style={{ fontWeight: 800, fontStyle: 'italic', color: '#fff' }}>Industry </span>
          <span
            className="gradient-text-animated"
            style={{ fontWeight: 900, fontStyle: 'italic' }}
          >
            Journey
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '620px', margin: '0 auto' }}
        >
          Applying full-stack architecture, modern UI frameworks, and Generative AI workflows in real-world web engineering.
        </motion.p>
      </div>

      {/* Timeline Container */}
      <div style={{ position: 'relative', maxWidth: '920px', margin: '0 auto', padding: '10px 0' }}>
        {/* Scroll-driven Vertical Track */}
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
        <motion.div
          style={{
            position: 'absolute',
            left: '29px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(to bottom, #3b82f6, #06b6d4, #8b5cf6)',
            transformOrigin: 'top',
            scaleY: lineScale,
            boxShadow: '0 0 12px rgba(59, 130, 246, 0.5)',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {experiences.map((exp, index) => (
            <div key={index} style={{ display: 'flex', gap: '28px', position: 'relative', alignItems: 'flex-start' }}>
              {/* Glowing Timeline Node */}
              <motion.div
                initial={{ scale: 0, rotate: -30 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ type: 'spring', stiffness: 200, damping: 16 }}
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
                  boxShadow: '0 0 22px rgba(59, 130, 246, 0.45)',
                  flexShrink: 0,
                  position: 'relative',
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    inset: '-6px',
                    borderRadius: '50%',
                    border: '1px solid var(--accent-cyan)',
                  }}
                />
                <Briefcase size={22} color="var(--accent-blue)" />
              </motion.div>

              {/* Experience Card */}
              <motion.div
                className="glass-panel"
                initial={{ opacity: 0, x: 45 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 110 }}
                whileHover={{
                  y: -5,
                  borderColor: 'rgba(59, 130, 246, 0.5)',
                  boxShadow: '0 22px 55px rgba(59, 130, 246, 0.14)',
                }}
                style={{
                  flex: 1,
                  padding: '2.4rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Left Accent Bar */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '12%',
                    bottom: '12%',
                    width: '4px',
                    background: 'linear-gradient(to bottom, var(--accent-blue), var(--accent-cyan))',
                    borderRadius: '0 4px 4px 0',
                  }}
                />

                {/* Top Meta */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '1.5rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                      <h3 style={{ fontSize: '1.45rem', fontWeight: 700, color: '#fff', letterSpacing: '-0.3px' }}>
                        {exp.role}
                      </h3>
                      <span
                        style={{
                          padding: '3px 11px',
                          borderRadius: '999px',
                          background: 'rgba(139, 92, 246, 0.14)',
                          border: '1px solid rgba(139, 92, 246, 0.35)',
                          color: '#c4b5fd',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                        }}
                      >
                        {exp.badge}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.98rem' }}>
                      <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{exp.company}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.88rem' }}>
                        <MapPin size={14} color="var(--accent-cyan)" /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        fontSize: '0.84rem',
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.28)',
                        color: '#34d399',
                        padding: '5px 13px',
                        borderRadius: '999px',
                        fontWeight: 600,
                      }}
                    >
                      {exp.isCurrent && (
                        <motion.span
                          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
                          transition={{ duration: 1.6, repeat: Infinity }}
                          style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981' }}
                        />
                      )}
                      <Calendar size={12} /> {exp.period}
                    </span>
                  </div>
                </div>

                {/* Highlights List */}
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.8rem' }}>
                  {exp.highlights.map((bullet, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: 0.12 + idx * 0.08 }}
                      whileHover={{ x: 6, color: '#f8fafc' }}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        color: 'var(--text-muted)',
                        fontSize: '0.98rem',
                        lineHeight: 1.65,
                        transition: 'color 0.2s',
                      }}
                    >
                      <ArrowRight size={16} color="var(--accent-blue)" style={{ marginTop: '5px', flexShrink: 0 }} />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                  <Sparkles size={14} color="var(--accent-cyan)" style={{ marginRight: '4px' }} />
                  {exp.tech.map((t, idx) => (
                    <motion.span
                      key={idx}
                      whileHover={{ scale: 1.07, borderColor: 'var(--accent-blue)', color: '#fff' }}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '999px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.03)',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        fontWeight: 500,
                      }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

