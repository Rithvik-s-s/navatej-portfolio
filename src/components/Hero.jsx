import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiArrowDown, FiPlay } from 'react-icons/fi';

// ─── Animated SVG Film Timeline ──────────────────────────────────────────────
function FilmTimeline() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow behind */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 rounded-full bg-accent-purple/10 blur-3xl" />
      </div>

      <svg
        width="420"
        height="360"
        viewBox="0 0 420 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-md"
        aria-hidden="true"
      >
        {/* Main timeline track */}
        <motion.rect
          x="40" y="170" width="340" height="22" rx="4"
          fill="url(#trackGrad)"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
          style={{ transformOrigin: 'left center' }}
        />

        {/* Secondary track */}
        <motion.rect
          x="40" y="200" width="280" height="12" rx="3"
          fill="url(#trackGrad2)"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.6 }}
          style={{ transformOrigin: 'left center' }}
        />

        {/* Third track */}
        <motion.rect
          x="40" y="218" width="200" height="12" rx="3"
          fill="url(#trackGrad3)"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.9 }}
          style={{ transformOrigin: 'left center' }}
        />

        {/* Playhead */}
        <motion.g
          initial={{ x: 40 }}
          animate={{ x: [40, 260, 40] }}
          transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity, delay: 1.2 }}
        >
          <line x1="0" y1="140" x2="0" y2="240" stroke="#7B5CF6" strokeWidth="2" />
          <polygon points="-6,140 6,140 0,152" fill="#7B5CF6" />
        </motion.g>

        {/* Clip blocks on track 1 */}
        {[
          { x: 60,  w: 80, color: '#7B5CF6', delay: 0.4 },
          { x: 160, w: 60, color: '#3B82F6', delay: 0.5 },
          { x: 240, w: 100,color: '#9d7cff', delay: 0.6 },
          { x: 350, w: 28, color: '#7B5CF6', delay: 0.7 },
        ].map((c, i) => (
          <motion.rect
            key={i}
            x={c.x} y="172" width={c.w} height="18" rx="3"
            fill={c.color}
            opacity={0.85}
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 0.85, scaleY: 1 }}
            transition={{ duration: 0.5, delay: c.delay }}
            style={{ transformOrigin: `${c.x + c.w / 2}px 181px` }}
          />
        ))}

        {/* Waveform on track 2 */}
        <motion.path
          d="M50 206 Q55 198 60 206 Q65 214 70 206 Q75 198 80 206 Q85 214 90 206 Q95 198 100 206 Q105 214 110 206 Q115 198 120 206 Q125 214 130 206 Q135 198 140 206 Q145 214 150 206 Q155 198 160 206 Q165 214 170 206 Q175 198 180 206 Q185 214 190 206 Q195 198 200 206 Q205 214 210 206 Q215 198 220 206 Q225 214 230 206 Q235 198 240 206 Q245 214 250 206 Q255 198 260 206 Q265 214 270 206 Q275 198 280 206 Q285 214 290 206 Q295 198 300 206 Q305 214 310 206"
          stroke="#3B82F6"
          strokeWidth="1.5"
          fill="none"
          opacity={0.7}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
        />

        {/* Timecode markers */}
        {[60, 120, 180, 240, 300, 360].map((x, i) => (
          <g key={i}>
            <line x1={x} y1="165" x2={x} y2="170" stroke="#4B5563" strokeWidth="1" />
            <text x={x} y="160" fill="#4B5563" fontSize="9" textAnchor="middle" fontFamily="monospace">
              {`0${i}:00`}
            </text>
          </g>
        ))}

        {/* Film strip left */}
        <g opacity={0.4}>
          {[0,1,2,3,4,5].map((i) => (
            <g key={i}>
              <rect x="8" y={60 + i * 22} width="20" height="18" rx="2" fill="#1e2028" stroke="#2a2d38" strokeWidth="1" />
              <rect x="10" y={62 + i * 22} width="16" height="14" rx="1" fill="#111318" />
              <rect x="4" y={63 + i * 22} width="3" height="4" rx="1" fill="#2a2d38" />
              <rect x="4" y={71 + i * 22} width="3" height="4" rx="1" fill="#2a2d38" />
              <rect x="29" y={63 + i * 22} width="3" height="4" rx="1" fill="#2a2d38" />
              <rect x="29" y={71 + i * 22} width="3" height="4" rx="1" fill="#2a2d38" />
            </g>
          ))}
        </g>

        {/* Color wheels (right) */}
        <motion.circle
          cx="385" cy="80" r="28"
          fill="url(#wheelGrad)"
          opacity={0.7}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '385px 80px' }}
        />
        <circle cx="385" cy="80" r="10" fill="#0d0d11" />
        <circle cx="385" cy="80" r="3" fill="#7B5CF6" />

        {/* Mini scope */}
        <rect x="358" y="120" width="56" height="35" rx="4" fill="#0d0d11" stroke="#1e2028" strokeWidth="1" />
        <motion.path
          d="M362 145 Q370 125 378 138 Q386 151 394 130 Q402 109 408 140"
          stroke="#7B5CF6"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1.5, repeat: Infinity, repeatDelay: 3 }}
        />

        {/* Play button floating */}
        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="210" cy="80" r="32" fill="rgba(123,92,246,0.15)" stroke="rgba(123,92,246,0.4)" strokeWidth="1.5" />
          <polygon points="202,66 202,94 230,80" fill="#7B5CF6" opacity={0.9} />
        </motion.g>

        {/* Gradients */}
        <defs>
          <linearGradient id="trackGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e2028" />
            <stop offset="100%" stopColor="#111318" />
          </linearGradient>
          <linearGradient id="trackGrad2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1a1c24" />
            <stop offset="100%" stopColor="#111318" />
          </linearGradient>
          <linearGradient id="trackGrad3" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#161820" />
            <stop offset="100%" stopColor="#111318" />
          </linearGradient>
          <conic-gradient id="wheelGrad" from="0deg">
            <stop offset="0%" stopColor="#7B5CF6" />
            <stop offset="33%" stopColor="#3B82F6" />
            <stop offset="66%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#7B5CF6" />
          </conic-gradient>
          <radialGradient id="wheelGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7B5CF6" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.6" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

// ─── Main Hero ────────────────────────────────────────────────────────────────
export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 60% 40%, rgba(123,92,246,0.12) 0%, transparent 70%)' }}
    >
      {/* Animated light streaks */}
      <div className="light-streak" style={{ top: '20%', animationDelay: '0s', animationDuration: '7s' }} />
      <div className="light-streak" style={{ top: '60%', animationDelay: '3s', animationDuration: '9s', opacity: 0.5 }} />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container-max relative z-10 w-full py-28 lg:py-0">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
          {/* ── Left: Content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start"
          >
            {/* Status badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="glass-purple px-4 py-1.5 rounded-full text-xs font-semibold text-accent-purple tracking-widest uppercase">
                ✦ Available for Projects
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-display-xl font-bold leading-tight mb-6"
            >
              I Edit Stories{' '}
              <br className="hidden sm:block" />
              That{' '}
              <span className="gradient-text italic">Stay With You.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="section-label mb-4"
            >
              Video Editor | CSE (AI &amp; ML) Student
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-base md:text-lg leading-relaxed max-w-xl mb-10"
            >
              Crafting cinematic edits through precise cuts, immersive color grading, 
              seamless transitions, and carefully layered sound design. Every frame 
              is intentional — every story, unforgettable.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
              <Link
                to="work"
                smooth
                duration={600}
                offset={-80}
                className="btn-primary cursor-pointer"
                id="hero-view-work"
              >
                <FiPlay size={15} />
                View My Work
              </Link>
              <Link
                to="contact"
                smooth
                duration={600}
                offset={-80}
                className="btn-outline cursor-pointer"
                id="hero-contact"
              >
                Contact Me
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-6">
              <span className="text-xs text-text-muted tracking-widest uppercase">Find me on</span>
              {/* TODO: Replace href with your actual GitHub URL */}
              <a
                href="https://github.com/navatej"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github"
                className="text-text-secondary hover:text-accent-purple transition-colors"
                aria-label="GitHub Profile"
              >
                <FiGithub size={20} />
              </a>
              {/* TODO: Replace href with your actual LinkedIn URL */}
              <a
                href="https://linkedin.com/in/navatej"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin"
                className="text-text-secondary hover:text-accent-blue transition-colors"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* ── Right: SVG Timeline Visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
            className="hidden lg:block relative"
          >
            <FilmTimeline />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
