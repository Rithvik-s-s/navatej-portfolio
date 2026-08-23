import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// ─── Timeline Data ────────────────────────────────────────────────────────────
const experiences = [
  {
    id: 'enthusiast',
    title: 'Video Editing Enthusiast',
    company: 'Self-Directed Learning',
    period: '2023 – Present',
    type: 'Creative Practice',
    points: [
      'Mastered the art of cuts and rhythm — learning to let the music breathe and the edit flow naturally with the emotion of each scene.',
      'Developed an eye for seamless video transitions, from jump cuts and match cuts to creative whip-pans and zoom transitions.',
      'Studied color grading workflows: shot-to-shot consistency, skin tone correction, and stylized looks (teal-orange, bleach bypass, cyberpunk).',
      'Built audio design skills — syncing sound effects to visual beats, layering ambience tracks, and mixing music with dialogue for balanced soundscapes.',
      'Practiced short-form video editing for gaming and lifestyle content, learning platform-specific pacing for YouTube and Instagram Reels.',
      'Experimented with multiple editing styles: cinematic, energetic, minimal, and abstract — to build versatility as a storyteller.',
    ],
  },
  {
    id: 'projects',
    title: 'Personal Projects',
    company: 'Portfolio Work',
    period: '2023 – Present',
    type: 'Production',
    points: [
      'Created gaming montage edits with beat-sync cuts, motion blur, and screen-recorded footage — focusing on high-paced visual storytelling.',
      'Produced cinematic montages using royalty-free footage, applying color grading techniques learned through DaVinci Resolve practice.',
      'Developed short-form reel edits optimized for vertical formats, exploring typography and text animation as part of the visual language.',
      'Applied sound design principles across all projects: selecting, trimming, and syncing music tracks and sound effects to enhance emotion.',
      'Iterated on projects with self-critique sessions, comparing edits frame-by-frame and improving timing, color, and pacing after each revision.',
    ],
  },
];

// ─── Timeline Entry ────────────────────────────────────────────────────────────
function TimelineEntry({ entry, index }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.15, ease: 'easeOut' }}
      className="relative pl-10 pb-12 last:pb-0"
    >
      {/* Timeline dot */}
      <div className="timeline-dot top-1" />

      {/* Content Card */}
      <div className="card p-6 group hover:border-accent-purple/30 transition-colors">
        {/* Top row */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="font-display text-xl font-bold text-text-primary mb-1">
              {entry.title}
            </h3>
            <p className="text-accent-purple text-sm font-medium">{entry.company}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="glass-purple text-accent-purple text-xs font-semibold px-3 py-1 rounded-full">
              {entry.period}
            </span>
            <span className="text-text-muted text-[11px] tracking-widest uppercase">
              {entry.type}
            </span>
          </div>
        </div>

        {/* Bullet points */}
        <ul className="flex flex-col gap-3">
          {entry.points.map((point, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 + i * 0.07 }}
              className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed"
            >
              <span className="mt-1.5 w-1 h-1 rounded-full bg-accent-purple flex-shrink-0" />
              {point}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

// ─── Main Experience ──────────────────────────────────────────────────────────
export default function Experience() {
  const [headerRef, headerInView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section
      id="experience"
      className="section-padding"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="container-max">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">— My Journey</p>
          <h2 className="font-display text-display-lg font-bold">
            Experience &{' '}
            <span className="gradient-text italic">Growth</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto mt-4 text-base">
            A record of my creative practice — where every project taught me something new
            about the craft of visual storytelling.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="timeline-line" />
          {experiences.map((entry, i) => (
            <TimelineEntry key={entry.id} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
