import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiLinkedin, FiPhone, FiMail, FiSend, FiCheck } from 'react-icons/fi';

/*
  ============================================================
  CONTACT DETAILS — Replace these before publishing:
  ============================================================
  PHONE:    8125835042
  EMAIL:    your.email@gmail.com   ← REPLACE with your real email
  GITHUB:   https://github.com/navatej  ← REPLACE with your GitHub URL
  LINKEDIN: https://linkedin.com/in/navatej  ← REPLACE with your LinkedIn URL
  ============================================================
*/

const CONTACT = {
  phone: '8125835042',
  email: 'navatejkunchakuri3@gmail.com',
  github: 'https://github.com/navatej',   // TODO: Replace with your GitHub URL
  linkedin: 'https://linkedin.com/in/navatej', // TODO: Replace with your LinkedIn URL
};

const PROJECT_TYPES = [
  'Gaming Edit',
  'Cinematic Montage',
  'Short-Form Reel',
  'Corporate/Brand Video',
  'Creative Motion Edit',
  'Color Grading Only',
  'Other / Just Saying Hi',
];

// ─── Contact Info Item ────────────────────────────────────────────────────────
function ContactItem({ icon, label, value, href }) {
  const inner = (
    <div className="flex items-center gap-3 p-4 glass rounded-xl border border-white/5 hover:border-accent-purple/25 transition-colors group">
      <div className="w-9 h-9 rounded-lg glass-purple flex items-center justify-center text-accent-purple flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-[11px] text-text-muted tracking-widest uppercase">{label}</p>
        <p className="text-sm text-text-secondary group-hover:text-white transition-colors">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission — wire to EmailJS, Formspree, or Netlify Forms as needed
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      formRef.current?.reset();
    }, 1500);
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="card p-6 md:p-8 flex flex-col gap-5"
      id="contact-form"
      noValidate
    >
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="text-xs text-text-muted tracking-wider uppercase mb-2 block">
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          placeholder="John Doe"
          className="w-full glass rounded-lg px-4 py-3 text-sm text-text-primary placeholder-text-muted border border-white/5 focus:border-accent-purple/40 focus:outline-none transition-colors"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="text-xs text-text-muted tracking-wider uppercase mb-2 block">
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          className="w-full glass rounded-lg px-4 py-3 text-sm text-text-primary placeholder-text-muted border border-white/5 focus:border-accent-purple/40 focus:outline-none transition-colors"
        />
      </div>

      {/* Project Type */}
      <div>
        <label htmlFor="contact-project" className="text-xs text-text-muted tracking-wider uppercase mb-2 block">
          Project Type
        </label>
        <select
          id="contact-project"
          name="projectType"
          required
          className="w-full glass rounded-lg px-4 py-3 text-sm text-text-secondary border border-white/5 focus:border-accent-purple/40 focus:outline-none transition-colors bg-bg-card appearance-none cursor-pointer"
          style={{ background: 'var(--bg-card)' }}
        >
          <option value="" disabled selected>Select a project type…</option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type} style={{ background: '#111318', color: '#F8F8F8' }}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="text-xs text-text-muted tracking-wider uppercase mb-2 block">
          Your Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          placeholder="Tell me about your project, timeline, and vision…"
          className="w-full glass rounded-lg px-4 py-3 text-sm text-text-primary placeholder-text-muted border border-white/5 focus:border-accent-purple/40 focus:outline-none transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        id="contact-submit"
        disabled={loading || submitted}
        className="btn-primary justify-center w-full"
        whileTap={{ scale: 0.98 }}
      >
        {submitted ? (
          <>
            <FiCheck size={16} /> Message Sent!
          </>
        ) : loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="3" />
              <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Sending…
          </span>
        ) : (
          <>
            <FiSend size={16} /> Send Message
          </>
        )}
      </motion.button>

      {submitted && (
        <p className="text-center text-sm text-green-400">
          Thanks! I'll get back to you soon ✦
        </p>
      )}
    </form>
  );
}

// ─── Main Contact ─────────────────────────────────────────────────────────────
export default function Contact() {
  const [headerRef, headerInView] = useInView({ threshold: 0.25, triggerOnce: true });

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(123,92,246,0.08) 0%, transparent 70%)' }} />

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">— Get In Touch</p>
          <h2 className="font-display text-display-lg font-bold">
            Have a story{' '}
            <span className="gradient-text italic">worth editing?</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto mt-4 text-base">
            Whether it's a gaming montage, a brand film, or a creative experiment — 
            I'd love to hear about it. Let's make something worth watching.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Left: Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <h3 className="font-display text-xl font-semibold text-text-primary mb-2">
              Let's connect
            </h3>
            <ContactItem
              icon={<FiPhone size={16} />}
              label="Phone"
              value={CONTACT.phone}
              href={`tel:${CONTACT.phone}`}
            />
            {/* TODO: Replace email in CONTACT object above */}
            <ContactItem
              icon={<FiMail size={16} />}
              label="Email"
              value={CONTACT.email}
              href={`mailto:${CONTACT.email}`}
            />
            {/* TODO: Replace GitHub URL in CONTACT object above */}
            <ContactItem
              icon={<FiGithub size={16} />}
              label="GitHub"
              value="@navatej"
              href={CONTACT.github}
            />
            {/* TODO: Replace LinkedIn URL in CONTACT object above */}
            <ContactItem
              icon={<FiLinkedin size={16} />}
              label="LinkedIn"
              value="Navatej Kunchakuri"
              href={CONTACT.linkedin}
            />

            {/* Availability badge */}
            <div className="mt-4 glass-purple rounded-xl p-4 border border-accent-purple/15">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-accent-purple tracking-widest uppercase">
                  Available for Projects
                </span>
              </div>
              <p className="text-text-secondary text-sm">
                Currently open to freelance editing projects and collaborations.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
