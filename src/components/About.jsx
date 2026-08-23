import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCamera, FiCpu, FiStar } from 'react-icons/fi';

function useScrollReveal(threshold = 0.2) {
  const [ref, inView] = useInView({ threshold, triggerOnce: true });
  return { ref, inView };
}

// ─── Portrait Placeholder ─────────────────────────────────────────────────────
function Portrait() {
  return (
    <div className="relative mx-auto lg:mx-0 w-64 md:w-80">
      {/* Outer cinematic frame */}
      <div className="relative rounded-2xl overflow-hidden border border-accent-purple/20 glow-purple-sm">
        {/* Corner accents */}
        <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-accent-purple z-10" />
        <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-accent-purple z-10" />
        <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-accent-purple z-10" />
        <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-accent-purple z-10" />

        {/*
          TODO: Replace the placeholder below with your actual portrait image:
          <img src="/images/navatej-portrait.jpg" alt="Navatej Kunchakuri" className="w-full h-96 object-cover" />
        */}
        <div
          className="w-full h-80 md:h-96 flex flex-col items-center justify-center gap-4"
          style={{ background: 'linear-gradient(135deg, #111318 0%, #16181f 50%, #0d0d11 100%)' }}
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-purple/30 to-accent-blue/30 flex items-center justify-center border border-accent-purple/30">
            <FiCamera size={36} className="text-accent-purple" />
          </div>
          <p className="text-text-muted text-xs tracking-widest uppercase">Portrait Placeholder</p>
          <p className="text-text-muted text-[10px] text-center px-6 leading-relaxed">
            Replace with your photo in Hero.jsx
          </p>
        </div>

        {/* Scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.5) 2px, rgba(255,255,255,0.5) 3px)',
          }}
        />
      </div>

      {/* Currently Creating badge */}
      <motion.div
        className="absolute -bottom-5 -right-5 glass-purple rounded-xl px-4 py-3 shadow-card"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-[10px] text-accent-purple tracking-widest uppercase font-semibold mb-1">Currently Creating</p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <p className="text-text-primary text-xs font-medium">Cinematic Edits</p>
        </div>
      </motion.div>

      {/* Floating skill tag */}
      <motion.div
        className="absolute -top-4 -left-4 glass rounded-lg px-3 py-2"
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <div className="flex items-center gap-1.5">
          <FiCpu size={12} className="text-accent-blue" />
          <span className="text-xs text-text-secondary font-medium">AI & ML</span>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ number, label }) {
  return (
    <div className="card p-5 text-center">
      <p className="gradient-text font-display text-3xl font-bold mb-1">{number}</p>
      <p className="text-text-secondary text-sm">{label}</p>
    </div>
  );
}

// ─── Main About ───────────────────────────────────────────────────────────────
export default function About() {
  const { ref, inView } = useScrollReveal();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  };

  return (
    <section id="about" className="section-padding" style={{ background: 'var(--bg-section)' }}>
      <div className="container-max">
        <div ref={ref}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            {/* Left: Portrait */}
            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start">
              <Portrait />
            </motion.div>

            {/* Right: Content */}
            <div className="flex flex-col gap-6">
              <motion.p variants={itemVariants} className="section-label">
                — About Me
              </motion.p>

              <motion.h2
                variants={itemVariants}
                className="font-display text-display-lg font-bold leading-tight"
              >
                Creative at heart.{' '}
                <span className="gradient-text italic">Technical by training.</span>
              </motion.h2>

              <motion.p variants={itemVariants} className="text-text-secondary leading-relaxed">
                I'm <span className="text-text-primary font-semibold">Navatej Kunchakuri</span> — 
                a passionate video editor and Computer Science Engineering student specializing in 
                Artificial Intelligence & Machine Learning at Sreenidhi University.
              </motion.p>

              <motion.p variants={itemVariants} className="text-text-secondary leading-relaxed">
                My editing style blends cinematic storytelling with precise technical execution. 
                I'm currently deepening my craft in{' '}
                <span className="text-accent-purple font-medium">DaVinci Resolve</span>, 
                exploring professional color grading pipelines, advanced audio design, 
                and motion graphics to bring raw footage to life.
              </motion.p>

              <motion.p variants={itemVariants} className="text-text-secondary leading-relaxed">
                Whether it's a high-energy gaming edit, a slow-burn cinematic montage, or 
                a punchy short-form reel — I approach every project with the same dedication: 
                make it feel real, make it feel good.
              </motion.p>

              {/* Stats */}
              <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 mt-2">
                <StatCard number="2+" label="Years Editing" />
                <StatCard number="10+" label="Projects Done" />
                <StatCard number="4" label="Styles Mastered" />
              </motion.div>

              {/* Tags */}
              <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mt-2">
                {[
                  'DaVinci Resolve', 'Color Grading', 'Sound Design',
                  'Storytelling', 'AI & ML', 'CSE Student'
                ].map((tag) => (
                  <span
                    key={tag}
                    className="glass px-3 py-1 rounded-full text-xs text-text-secondary border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
