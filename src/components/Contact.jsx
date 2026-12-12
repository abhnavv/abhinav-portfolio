import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Mail, Phone, MapPin, Linkedin, Github, CheckCircle2, Send, Globe } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please fill in both your Name and Email.');
      return;
    }

    const emailTo = 'abhinavpk131@gmail.com';
    const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone || 'N/A'}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);

    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" style={{ width: '100%', position: 'relative', marginTop: '100px' }}>
      {/* Top transition area with light background */}
      <div
        style={{
          background: '#f5f5f7',
          color: '#000',
          padding: '130px 5% 150px',
          borderTopLeftRadius: '60px',
          borderTopRightRadius: '60px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '16%',
            left: '7%',
            filter: 'drop-shadow(0 20px 20px rgba(236,72,153,0.25))',
            pointerEvents: 'none',
          }}
        >
          <Sparkles size={76} color="#ec4899" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 32, 0], rotate: [0, -18, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          style={{
            position: 'absolute',
            top: '38%',
            right: '7%',
            filter: 'drop-shadow(0 20px 20px rgba(234,179,8,0.25))',
            pointerEvents: 'none',
          }}
        >
          <Zap size={94} color="#eab308" />
        </motion.div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            maxWidth: '1200px',
            margin: '0 auto',
            gap: '4rem',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <motion.div
            style={{ flex: '1 1 380px' }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="display-heading"
              style={{
                fontSize: '4.8rem',
                fontWeight: 900,
                lineHeight: 0.98,
                textTransform: 'uppercase',
                letterSpacing: '-2px',
                marginBottom: '1.5rem',
              }}
            >
              Let&apos;s
              <br />
              Get In
              <br />
              Touch
            </h2>
            <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1.5rem', maxWidth: '380px' }}>
              Seeking an entry-level Full-Stack Developer role or exciting collaborative project. Let&apos;s build something impactful together.
            </p>
            <motion.a
              href="mailto:abhinavpk131@gmail.com"
              whileHover={{ x: 5 }}
              style={{
                fontSize: '1.15rem',
                fontWeight: 600,
                textDecoration: 'underline',
                color: 'var(--accent-blue)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <Mail size={20} /> abhinavpk131@gmail.com
            </motion.a>
          </motion.div>

          <motion.div
            style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  textAlign: 'center',
                  padding: '3rem 2rem',
                  background: '#fff',
                  borderRadius: '30px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1rem',
                  border: '1px solid rgba(0,0,0,0.05)',
                }}
              >
                <CheckCircle2 size={60} color="var(--accent-blue)" />
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Draft Prepared!</h3>
                <p style={{ color: '#666', fontSize: '1.05rem', lineHeight: 1.6 }}>
                  Your email client has been opened to send the message. If it didn&apos;t open, you can email directly at{' '}
                  <strong>abhinavpk131@gmail.com</strong>.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name*"
                  required
                  style={{
                    width: '100%',
                    padding: '15px 0',
                    border: 'none',
                    borderBottom: '2px solid rgba(0,0,0,0.12)',
                    background: 'transparent',
                    fontSize: '1.08rem',
                    outline: 'none',
                    color: '#000',
                  }}
                />

                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email*"
                    required
                    style={{
                      flex: '1 1 180px',
                      padding: '15px 0',
                      border: 'none',
                      borderBottom: '2px solid rgba(0,0,0,0.12)',
                      background: 'transparent',
                      fontSize: '1.08rem',
                      outline: 'none',
                      color: '#000',
                    }}
                  />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    style={{
                      flex: '1 1 180px',
                      padding: '15px 0',
                      border: 'none',
                      borderBottom: '2px solid rgba(0,0,0,0.12)',
                      background: 'transparent',
                      fontSize: '1.08rem',
                      outline: 'none',
                      color: '#000',
                    }}
                  />
                </div>

                <input
                  type="text"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  style={{
                    width: '100%',
                    padding: '15px 0',
                    border: 'none',
                    borderBottom: '2px solid rgba(0,0,0,0.12)',
                    background: 'transparent',
                    fontSize: '1.08rem',
                    outline: 'none',
                    marginBottom: '1rem',
                    color: '#000',
                  }}
                />

                {error && <p style={{ color: '#dc2626', fontSize: '0.95rem', fontWeight: 500 }}>{error}</p>}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, backgroundColor: '#000', color: '#fff' }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    padding: '16px',
                    borderRadius: '30px',
                    border: '2px solid rgba(0,0,0,0.15)',
                    background: 'transparent',
                    fontWeight: 700,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    color: '#000',
                    transition: 'background-color 0.25s, color 0.25s',
                  }}
                >
                  <span>SEND MESSAGE</span>
                  <Send size={16} />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Massive Dark Footer */}
      <div
        style={{
          background: '#050508',
          color: '#fff',
          padding: '100px 5% 50px 5%',
          borderTopLeftRadius: '60px',
          borderTopRightRadius: '60px',
          marginTop: '-60px',
          position: 'relative',
          zIndex: 5,
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '4rem',
            marginBottom: '70px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <h2
              className="display-heading"
              style={{
                fontSize: '5.5rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                lineHeight: 0.92,
                letterSpacing: '-2px',
                color: 'transparent',
                WebkitTextStroke: '2px rgba(255,255,255,0.22)',
              }}
            >
              ABHINAV
              <br />P K
            </h2>
          </motion.div>

          <div style={{ display: 'flex', gap: '3.5rem', flexWrap: 'wrap' }}>
            <div>
              <h4
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '1.3rem',
                }}
              >
                Social
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '1rem' }}>
                <li>
                  <motion.a
                    href="https://linkedin.com/in/abhinav--pk"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4, color: 'var(--accent-blue)' }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Linkedin size={16} color="var(--accent-blue)" /> LinkedIn
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    href="https://github.com/abhnavv"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4, color: 'var(--accent-blue)' }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Github size={16} /> GitHub
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    href="https://abhinavpk-portfolio.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4, color: 'var(--accent-blue)' }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Globe size={16} color="var(--accent-cyan)" /> Portfolio
                  </motion.a>
                </li>
              </ul>
            </div>

            <div>
              <h4
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '1.3rem',
                }}
              >
                Contact
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '1rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={16} color="var(--accent-blue)" /> abhinavpk131@gmail.com
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Phone size={16} color="var(--accent-blue)" /> +91 9383455447
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={16} color="var(--accent-blue)" /> Malappuram, Kerala, India
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Animated Abstract Colorful Shapes Row */}
        <div
          className="footer-shapes"
          style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '140px' }}
        >
          <motion.div
            animate={{ borderRadius: ['40% 60% 70% 30% / 40% 50% 60% 50%', '60% 40% 30% 70% / 60% 40% 50% 50%', '40% 60% 70% 30% / 40% 50% 60% 50%'], y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.15 }}
            style={{ width: '90px', height: '90px', background: '#fff' }}
          />
          <motion.div
            animate={{ rotate: [0, 90, 180, 270, 360] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            whileHover={{ scale: 1.15 }}
            style={{ width: '90px', height: '90px', background: '#ec4899', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', padding: '10px', borderRadius: '16px' }}
          >
            <div style={{ background: '#050508', borderRadius: '50%' }} />
            <div style={{ background: '#050508', borderRadius: '50%' }} />
            <div style={{ background: '#050508', borderRadius: '50%' }} />
            <div style={{ background: '#050508', borderRadius: '50%' }} />
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.15 }}
            style={{ width: '90px', height: '90px', background: '#38bdf8', borderRadius: '50% 0 0 50%' }}
          />
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.2 }}
            style={{ width: '108px', height: '108px', background: '#8b5cf6', borderRadius: '50%' }}
          />
          <motion.div
            animate={{ rotate: [90, 105, 90], y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.15 }}
            style={{ width: '0', height: '0', borderLeft: '45px solid transparent', borderRight: '45px solid transparent', borderBottom: '90px solid #fff' }}
          />
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, 12, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.15 }}
            style={{ width: '90px', height: '90px', background: '#f59e0b', borderRadius: '50% 50% 0 0' }}
          />
          <motion.div
            animate={{ scale: [1, 0.92, 1], rotate: [0, -180, -360] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            whileHover={{ scale: 1.15 }}
            style={{ width: '90px', height: '90px', border: '26px solid #ec4899', borderRadius: '50%' }}
          />
        </div>

        <div
          style={{
            textAlign: 'center',
            marginTop: '50px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '28px',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
          }}
        >
          © 2026 Abhinav P K. Built with React, Three.js &amp; Framer Motion.
        </div>
      </div>
    </section>
  );
}
