import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, ChevronDown } from 'lucide-react';

const roles = [
  'Aspiring Full-Stack Developer',
  'MERN, MEAN & Next.js Developer',
  'AI / ML & GenAI Integrator',
];

const orbitBadges = [
  { label: 'React & Next.js', color: '#61DAFB', top: '6%', left: '-6%', delay: 0 },
  { label: 'Node & Express', color: '#22c55e', top: '16%', right: '-10%', delay: 0.8 },
  { label: 'Python & FastAPI', color: '#3b82f6', bottom: '18%', left: '-10%', delay: 1.4 },
  { label: 'Three.js & AI', color: '#a855f7', bottom: '8%', right: '-4%', delay: 2.0 },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const yText = useTransform(scrollY, [0, 500], [0, 110]);
  const opacityText = useTransform(scrollY, [0, 480], [1, 0]);

  const scaleAvatar = useTransform(scrollY, [0, 500], [1, 0.84]);
  const opacityAvatar = useTransform(scrollY, [0, 480], [1, 0]);
  const yAvatar = useTransform(scrollY, [0, 500], [0, 60]);

  const nameLetters = 'Abhinav P K'.split('');

  return (
    <motion.section id="hero" className="section-container hero-section">
      {/* Ambient Animated Background Glows */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.22, 0.14] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          width: '520px',
          height: '520px',
          background: 'radial-gradient(circle, var(--accent-blue) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(90px)',
          zIndex: -1,
          left: '6%',
          top: '16%',
          y: yText,
          pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute',
          width: '420px',
          height: '420px',
          background: 'radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(90px)',
          zIndex: -1,
          right: '8%',
          bottom: '10%',
          pointerEvents: 'none',
        }}
      />

      {/* Left Column */}
      <motion.div style={{ flex: '1.15 1 480px', zIndex: 2, y: yText, opacity: opacityText }}>
        {/* Status & Location Pills */}
        <motion.div
          className="hero-badge-row"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '1.5rem', alignItems: 'center' }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.28)',
              color: '#34d399',
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.3px',
            }}
          >
            <motion.span
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 10px #10b981',
              }}
            />
            Intern @ Luminar Technolab · Open to Work
          </span>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border-light)',
              color: 'var(--text-muted)',
              fontSize: '0.82rem',
              fontWeight: 500,
            }}
          >
            <MapPin size={13} color="var(--accent-blue)" /> Malappuram, Kerala
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          style={{
            color: 'var(--text-muted)',
            fontSize: '1.15rem',
            letterSpacing: '1.5px',
            marginBottom: '0.5rem',
            fontWeight: 500,
            textTransform: 'uppercase',
          }}
        >
          Hello, I&apos;m
        </motion.p>

        {/* Staggered Kinetic Name Reveal */}
        <h1
          className="hero-title"
          style={{
            fontSize: '4.9rem',
            fontWeight: 900,
            margin: '0 0 0.6rem 0',
            lineHeight: 1.05,
            letterSpacing: '-2px',
            display: 'flex',
            flexWrap: 'wrap',
          }}
        >
          {nameLetters.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 35, rotateX: -50 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.12 + idx * 0.035,
                type: 'spring',
                stiffness: 180,
                damping: 16,
              }}
              style={{
                display: 'inline-block',
                whiteSpace: char === ' ' ? 'pre' : 'normal',
                background: idx >= 8 ? 'linear-gradient(135deg, #3b82f6, #06b6d4)' : 'none',
                WebkitBackgroundClip: idx >= 8 ? 'text' : 'unset',
                WebkitTextFillColor: idx >= 8 ? 'transparent' : '#fff',
              }}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        {/* Animated Role Switcher */}
        <div style={{ marginBottom: '1.8rem' }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            style={{ fontSize: '1.35rem', color: 'var(--text-muted)', fontWeight: 400, marginBottom: '0.35rem' }}
          >
            B.Tech CSE Graduate (2026)
          </motion.p>
          <div style={{ height: '2.4rem', overflow: 'hidden', position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -24, filter: 'blur(4px)' }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
                className="gradient-text-animated"
                style={{ fontSize: '1.85rem', fontWeight: 700, fontFamily: "'Outfit', sans-serif" }}
              >
                {roles[roleIndex]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            maxWidth: '540px',
            lineHeight: 1.7,
            marginBottom: '2.4rem',
            color: 'var(--text-muted)',
            fontSize: '1.08rem',
          }}
        >
          Building scalable full-stack web apps with React, Angular, Next.js, Node.js, and FastAPI — enriched with Machine Learning pipelines, 3D digital twins, and Gemini AI integrations.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}
        >
          <motion.a
            href="#projects"
            className="btn-shimmer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '14px 28px',
              fontWeight: 600,
              color: '#fff',
              background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
              borderRadius: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 10px 25px rgba(59, 130, 246, 0.35)',
            }}
          >
            View My Work <ArrowUpRight size={18} />
          </motion.a>
          <motion.a
            href="/ABHINAV_PK_Resume.pdf"
            download="ABHINAV_PK_Resume.pdf"
            className="glass-panel btn-shimmer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '14px 28px',
              fontWeight: 600,
              color: '#fff',
              borderRadius: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            Download Resume <Download size={17} />
          </motion.a>
        </motion.div>

        {/* Quick Social Links */}
        <motion.div
          className="hero-socials"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}
        >
          {[
            { icon: <Github size={18} />, href: 'https://github.com/abhnavv', label: 'GitHub' },
            { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/abhinav--pk', label: 'LinkedIn' },
            { icon: <Mail size={18} />, href: 'mailto:abhinavpk131@gmail.com', label: 'Email' },
          ].map((social, i) => (
            <motion.a
              key={i}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={social.label}
              whileHover={{ y: -4, scale: 1.1, borderColor: 'var(--accent-blue)', color: '#fff' }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                border: '1px solid var(--border-light)',
                background: 'rgba(255, 255, 255, 0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                transition: 'color 0.25s, border-color 0.25s',
              }}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Right Column: Animated Avatar + Orbital Rings */}
      <motion.div
        style={{
          flex: '0.9 1 360px',
          display: 'flex',
          justifyContent: 'center',
          position: 'relative',
          scale: scaleAvatar,
          opacity: opacityAvatar,
          y: yAvatar,
        }}
      >
        <div className="hero-avatar-wrap">
          {/* Outer Rotating Gradient Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
            style={{
              position: 'absolute',
              inset: '-14px',
              borderRadius: '50%',
              background: 'conic-gradient(from 0deg, rgba(59,130,246,0.65), transparent 35%, rgba(6,182,212,0.65) 65%, transparent 90%)',
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
              WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
              pointerEvents: 'none',
            }}
          />

          {/* Inner Dashed Counter-Rotating Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
            style={{
              position: 'absolute',
              inset: '4px',
              borderRadius: '50%',
              border: '1px dashed rgba(96, 165, 250, 0.28)',
              pointerEvents: 'none',
            }}
          />

          {/* Portrait Image */}
          <motion.img
            src="/avatar.png"
            alt="Abhinav P K"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
            transition={{
              opacity: { duration: 0.6 },
              scale: { duration: 0.6, type: 'spring' },
              y: { repeat: Infinity, duration: 5.5, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.04 }}
            style={{
              width: '88%',
              height: '88%',
              objectFit: 'cover',
              objectPosition: 'center 25%',
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.12)',
              boxShadow: '0 25px 65px rgba(0,0,0,0.85), 0 0 50px rgba(59, 130, 246, 0.22)',
              cursor: 'pointer',
            }}
          />

          {/* Floating Tech Badges */}
          {orbitBadges.map((badge, i) => (
            <motion.div
              key={i}
              className="hero-orbit-badge glass-panel"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, i % 2 === 0 ? -10 : 10, 0],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.6 + i * 0.12 },
                scale: { duration: 0.5, delay: 0.6 + i * 0.12, type: 'spring' },
                y: { repeat: Infinity, duration: 3.6 + i * 0.4, ease: 'easeInOut', delay: badge.delay },
              }}
              whileHover={{ scale: 1.12, borderColor: badge.color }}
              style={{
                position: 'absolute',
                top: badge.top,
                bottom: badge.bottom,
                left: badge.left,
                right: badge.right,
                padding: '8px 14px',
                borderRadius: '12px',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
                zIndex: 5,
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: badge.color,
                  boxShadow: `0 0 8px ${badge.color}`,
                }}
              />
              {badge.label}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scroll Down Prompt */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.6 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        }}
        whileHover={{ opacity: 1 }}
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          fontSize: '0.72rem',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}
      >
        <span>Scroll</span>
        <ChevronDown size={16} color="var(--accent-blue)" />
      </motion.a>
    </motion.section>
  );
}
