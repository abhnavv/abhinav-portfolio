import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Github, ExternalLink, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'Bookstore Application',
    subtitle: 'AI-Powered Full-Stack Online Bookstore',
    category: 'FULL STACK / E-COMMERCE',
    year: '2026',
    desc: 'A full-stack online bookstore using React.js, Node.js, Express.js, and MongoDB featuring book listing, search, filtering, CRUD operations, and Postman-tested backend routes.',
    highlights: [
      'Google OAuth authentication, protected routes & role-based admin approval',
      'Google Gemini API integration to auto-generate book abstracts',
      'Multer book image uploads & Stripe payment processing & verification',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Google OAuth', 'Gemini API', 'Multer', 'Stripe'],
    image: '/bookstore_project.png',
    color: '#f59e0b',
    live: 'https://bookstore-threeblush.vercel.app',
    github: 'https://github.com/abhnavv/Bookstore',
  },
  {
    id: '02',
    title: 'SHIELD',
    subtitle: 'AI-Based Real-Time Landslide & Flood Prediction',
    category: 'AI / ML & DIGITAL TWIN',
    year: '2026',
    desc: 'An intelligent real-time disaster prediction platform powered by an LSTM machine learning model on sensor data, containerized REST APIs, interactive dashboards, and 3D landslide visualization.',
    highlights: [
      'LSTM-based ML model for real-time landslide & flood prediction',
      'FastAPI REST APIs containerized with Docker & Firebase sensor storage',
      'Next.js + Recharts live dashboards & Three.js 3D digital twin simulation',
    ],
    tech: ['Python', 'FastAPI', 'Docker', 'Firebase', 'Three.js', 'Next.js', 'Recharts', 'LSTM'],
    image: '/shield_project.png',
    color: '#3b82f6',
    live: null,
    github: 'https://github.com/abhnavv/SHIELD',
  },
  {
    id: '03',
    title: 'SWEETY',
    subtitle: 'Glucose Reading Tracker',
    category: 'FULL STACK / POSTGRESQL',
    year: '2026',
    desc: 'A full-stack blood glucose monitoring platform deployed across Vercel, Render, and Neon PostgreSQL—featuring interactive Recharts analytics, daily/monthly reports, and Docker Compose orchestration.',
    highlights: [
      'Neon PostgreSQL (SSL) relational schema with foreign keys & data integrity constraints',
      '4 daily meal slots (40–600 mg/dL) with Formik + Yup validation, bcrypt & JWT auth',
      'Daily & monthly min/max/avg reports with Recharts trends; Vercel + Render deployment',
    ],
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Recharts', 'Node.js', 'Express.js', 'PostgreSQL', 'Neon', 'JWT', 'Docker'],
    image: '/sweety_project.jpg',
    color: '#10b981',
    live: 'https://sweety-glucose-tracker-livid.vercel.app/dashboard',
    github: 'https://github.com/abhnavv/sweety-glucose-tracker',
  },
  {
    id: '04',
    title: 'Personal Portfolio',
    subtitle: 'Interactive 3D Animated Web Experience',
    category: 'WEB DEVELOPMENT',
    year: '2026',
    desc: 'A highly interactive 3D animated portfolio featuring reactive Three.js shaders, particle constellations, scroll-driven stacking cards, and Framer Motion spring physics.',
    highlights: [
      'Reactive Three.js liquid orb & mouse-parallax particle starfield',
      'Scroll-progress beams, animated counters & filterable skills grid',
      'Sticky stacking project cards with 3D perspective tilt',
    ],
    tech: ['React.js', 'Three.js', 'Framer Motion', 'Vite'],
    image: '/portfolio_project.png',
    color: '#06b6d4',
    live: 'https://abhinavpk-portfolio.vercel.app',
    github: 'https://github.com/abhnavv/abhinav-portfolio',
  },
];

function Card({ project, i, progress, range, targetScale }) {
  const containerRef = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);
  const isEven = i % 2 === 1;

  // 3D Tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 180, damping: 24 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'sticky',
        top: 0,
        padding: '20px 0',
      }}
    >
      <motion.div
        className="project-card-inner"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          top: `calc(-4vh + ${i * 26}px)`,
          scale,
          rotateX,
          rotateY,
          transformPerspective: 1200,
        }}
      >
        {/* Preview Side */}
        <div
          className="project-preview-pane"
          style={{
            order: isEven ? 2 : 1,
            background: `radial-gradient(circle at ${isEven ? '30%' : '70%'} 50%, ${project.color}1c 0%, transparent 72%)`,
          }}
        >
          {/* Large faded number */}
          <span
            style={{
              position: 'absolute',
              fontSize: '15rem',
              fontWeight: 900,
              color: 'rgba(255,255,255,0.03)',
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: '-10px',
              userSelect: 'none',
              lineHeight: 1,
            }}
          >
            {project.id}
          </span>

          {/* Project image */}
          <motion.img
            src={project.image}
            alt={project.title}
            style={{
              width: '92%',
              height: '80%',
              maxHeight: '340px',
              objectFit: 'cover',
              borderRadius: '18px',
              border: '1px solid rgba(255,255,255,0.1)',
              position: 'relative',
              zIndex: 2,
              boxShadow: `0 22px 60px ${project.color}28`,
            }}
            whileHover={{ scale: 1.04, y: -4 }}
            transition={{ duration: 0.35, type: 'spring', stiffness: 200 }}
          />

          {/* Subtle glow behind */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.14, 0.24, 0.14] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: '220px',
              height: '220px',
              background: project.color,
              borderRadius: '50%',
              filter: 'blur(85px)',
              zIndex: 1,
            }}
          />
        </div>

        {/* Content Side */}
        <div className="project-content-pane" style={{ order: isEven ? 1 : 2 }}>
          {/* Category & Year Tag */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '0.9rem',
              fontSize: '0.78rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: 700,
              color: 'var(--text-muted)',
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            <span style={{ color: project.color }}>◆</span>
            <span>{project.category}</span>
            <span
              style={{
                color: project.color,
                background: `${project.color}18`,
                padding: '3px 10px',
                borderRadius: '20px',
                fontSize: '0.74rem',
              }}
            >
              {project.year}
            </span>
          </div>

          <h3
            style={{
              fontSize: '2.35rem',
              fontWeight: 800,
              marginBottom: '0.35rem',
              lineHeight: 1.1,
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: '-0.8px',
              color: '#fff',
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              fontSize: '1.05rem',
              color: project.color,
              fontWeight: 600,
              marginBottom: '1rem',
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            {project.subtitle}
          </p>

          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '0.96rem',
              lineHeight: 1.6,
              marginBottom: '1.1rem',
            }}
          >
            {project.desc}
          </p>

          {/* Key Highlights */}
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '1.3rem' }}>
            {project.highlights.map((h, idx) => (
              <li
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  fontSize: '0.86rem',
                  color: '#cbd5e1',
                  lineHeight: 1.45,
                }}
              >
                <CheckCircle2 size={14} color={project.color} style={{ marginTop: '3px', flexShrink: 0 }} />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '1.5rem' }}>
            {project.tech.map((t, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.08, borderColor: project.color, color: '#fff' }}
                style={{
                  padding: '5px 12px',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  fontWeight: 500,
                  background: 'rgba(255,255,255,0.03)',
                }}
              >
                {t}
              </motion.span>
            ))}
          </div>

          {/* Action Links */}
          <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {project.live && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer"
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  background: project.color,
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  borderRadius: '10px',
                  fontFamily: "'Outfit', sans-serif",
                  boxShadow: `0 6px 18px ${project.color}40`,
                }}
              >
                <ExternalLink size={15} /> Live Demo
              </motion.a>
            )}
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.04, borderColor: 'rgba(255,255,255,0.45)', backgroundColor: 'rgba(255,255,255,0.06)' }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                background: project.live ? 'transparent' : project.color,
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.88rem',
                borderRadius: '10px',
                border: project.live ? '1px solid rgba(255,255,255,0.16)' : 'none',
                fontFamily: "'Outfit', sans-serif",
                boxShadow: project.live ? 'none' : `0 6px 18px ${project.color}40`,
              }}
            >
              <Github size={15} /> View Code
            </motion.a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="projects" ref={containerRef} style={{ position: 'relative', marginTop: '80px', marginBottom: '100px' }}>
      {/* Header Section */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '0 5% 3rem 5%',
          gap: '2rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '1.2rem' }}>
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
              Projects
            </span>
            <div style={{ width: '30px', height: '2px', background: 'var(--accent-blue)' }} />
          </div>
          <h2
            className="display-heading"
            style={{
              fontSize: '4.8rem',
              lineHeight: 1.05,
              letterSpacing: '-1px',
              fontFamily: "'Playfair Display', serif",
            }}
          >
            <span style={{ fontWeight: 800, fontStyle: 'italic', color: '#fff' }}>Selected</span>
            <br />
            <span className="gradient-text-animated" style={{ fontWeight: 900, fontStyle: 'italic' }}>
              work
            </span>
          </h2>
        </motion.div>

        <motion.p
          className="projects-header-desc"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          style={{
            color: 'var(--text-muted)',
            fontSize: '1.08rem',
            lineHeight: 1.7,
            maxWidth: '420px',
            textAlign: 'right',
          }}
        >
          Full-stack web platforms, real-time LSTM disaster prediction with 3D digital twins, and Generative AI integrations.
        </motion.p>
      </div>

      {projects.map((project, i) => {
        const targetScale = 1 - (projects.length - i) * 0.04;
        const range = [i * (1 / projects.length), 1];
        return (
          <Card
            key={project.id}
            i={i}
            project={project}
            progress={scrollYProgress}
            range={range}
            targetScale={targetScale}
          />
        );
      })}
    </section>
  );
}
