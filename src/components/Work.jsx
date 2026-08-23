import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiPlay, FiX, FiExternalLink, FiLayers, FiZap } from 'react-icons/fi';
import { SiDavinciresolve } from 'react-icons/si';

// ─── Project Data ─────────────────────────────────────────────────────────────
/*
  TODO: Replace `videoUrl` in each project with your YouTube embed URL or Google Drive embed link.
  Format for YouTube: "https://www.youtube.com/embed/VIDEO_ID"
  Format for Drive:   "https://drive.google.com/file/d/FILE_ID/preview"
*/
const projects = [
  {
    id: 'gaming-edit',
    title: 'Apex Chronicles',
    category: 'Gaming Edit',
    description:
      'A fast-paced, high-energy gaming montage built around precise beat-sync cuts, dynamic transitions, and motion-blur effects that keep the viewer locked in.',
    tools: ['DaVinci Resolve', 'After Effects'],
    toolIcons: [<SiDavinciresolve size={14} />, <FiZap size={14} />],
    videoUrl: '', // TODO: Replace with actual video embed URL
    gradientFrom: '#7B5CF6',
    gradientTo: '#3B82F6',
    label: 'Gaming',
  },
  {
    id: 'cinematic-montage',
    title: 'Golden Hour',
    category: 'Cinematic Montage',
    description:
      'An atmospheric cinematic piece exploring the interplay of light and shadow during dusk, featuring teal-orange color grades and slow, deliberate pacing.',
    tools: ['DaVinci Resolve', 'Audacity'],
    toolIcons: [<SiDavinciresolve size={14} />],
    videoUrl: '', // TODO: Replace with actual video embed URL
    gradientFrom: '#c97b1a',
    gradientTo: '#7B5CF6',
    label: 'Cinematic',
  },
  {
    id: 'short-form-reel',
    title: 'Motion Reel 01',
    category: 'Short-Form Reel',
    description:
      'A punchy 60-second creative reel designed for Instagram and YouTube Shorts — rapid cuts, glitch transitions, and a driving electronic soundtrack.',
    tools: ['Adobe Premiere Pro', 'After Effects'],
    toolIcons: [<FiLayers size={14} />, <FiZap size={14} />],
    videoUrl: '', // TODO: Replace with actual video embed URL
    gradientFrom: '#3B82F6',
    gradientTo: '#10b981',
    label: 'Reel',
  },
  {
    id: 'creative-motion',
    title: 'Fragments',
    category: 'Creative Motion Edit',
    description:
      'An experimental motion edit blending abstract visuals with rhythmic sound design, exploring creative expression through layered compositing and color.',
    tools: ['After Effects', 'DaVinci Resolve'],
    toolIcons: [<FiZap size={14} />, <SiDavinciresolve size={14} />],
    videoUrl: '', // TODO: Replace with actual video embed URL
    gradientFrom: '#9d7cff',
    gradientTo: '#f43f5e',
    label: 'Motion',
  },
];

// ─── Thumbnail Placeholder ────────────────────────────────────────────────────
function Thumbnail({ project }) {
  return (
    <div
      className="relative w-full h-52 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${project.gradientFrom}22 0%, ${project.gradientTo}22 100%)`,
      }}
    >
      {/* Cinematic bars */}
      <div className="absolute top-0 left-0 right-0 h-5 bg-black/60 z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-5 bg-black/60 z-10" />

      {/* Play icon */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-sm"
          style={{ background: `${project.gradientFrom}44` }}
        >
          <FiPlay size={22} className="text-white ml-1" />
        </div>
      </div>

      {/* Gradient lines decoration */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 20px,
            ${project.gradientFrom}15 20px,
            ${project.gradientFrom}15 21px
          )`,
        }}
      />

      {/* Category badge */}
      <div className="absolute top-7 left-3 z-20">
        <span
          className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
          style={{ background: `${project.gradientFrom}66`, color: 'white' }}
        >
          {project.label}
        </span>
      </div>

      {/* Placeholder notice */}
      <div className="absolute bottom-7 right-3 z-20 text-[9px] text-white/30">
        Placeholder — Replace with video
      </div>
    </div>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index, onOpen }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      ref={ref}
      id={`project-card-${project.id}`}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className="card overflow-hidden cursor-pointer group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(project)}
      aria-label={`Open project: ${project.title}`}
    >
      {/* Thumbnail with hover overlay */}
      <div className="relative overflow-hidden">
        <Thumbnail project={project} />

        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-30"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-accent-purple flex items-center justify-center glow-purple">
              <FiPlay size={18} className="text-white ml-0.5" />
            </div>
            <span className="text-white text-xs font-semibold tracking-wider uppercase">
              Watch Project
            </span>
          </div>
        </motion.div>
      </div>

      {/* Card Content */}
      <div className="p-5">
        <p className="section-label text-[10px] mb-2">{project.category}</p>
        <h3 className="font-display text-xl font-bold text-text-primary mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tools */}
        <div className="flex items-center gap-2 flex-wrap">
          {project.toolIcons.map((icon, i) => (
            <span key={i} className="text-accent-purple/60">{icon}</span>
          ))}
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="text-[11px] text-text-muted glass px-2 py-0.5 rounded border border-white/5"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Modal / Lightbox ─────────────────────────────────────────────────────────
function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

          {/* Modal */}
          <motion.div
            className="relative z-10 w-full max-w-3xl glass rounded-2xl overflow-hidden shadow-card"
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full glass flex items-center justify-center text-text-secondary hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <FiX size={16} />
            </button>

            {/* Video area */}
            <div className="relative w-full bg-black" style={{ paddingTop: '56.25%' }}>
              {project.videoUrl ? (
                /*
                  TODO: Once you add a videoUrl to the project, this iframe will render your video.
                  YouTube: "https://www.youtube.com/embed/YOUR_VIDEO_ID"
                  Drive:   "https://drive.google.com/file/d/YOUR_FILE_ID/preview"
                */
                <iframe
                  src={project.videoUrl}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={project.title}
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: `${project.gradientFrom}33`, border: `1px solid ${project.gradientFrom}55` }}
                  >
                    <FiPlay size={26} className="text-white ml-1" />
                  </div>
                  <p className="text-text-muted text-sm">Video link not yet added</p>
                  <p className="text-text-muted text-xs px-8 text-center">
                    Add a <code className="text-accent-purple">videoUrl</code> to this project in{' '}
                    <code className="text-accent-purple">Work.jsx</code>
                  </p>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="section-label text-[10px] mb-1">{project.category}</p>
                  <h3 className="font-display text-2xl font-bold text-text-primary">{project.title}</h3>
                </div>
                {project.videoUrl && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-text-muted hover:text-white transition-colors mt-1"
                  >
                    <FiExternalLink size={13} /> Open
                  </a>
                )}
              </div>
              <p className="text-text-secondary text-sm leading-relaxed mt-3">{project.description}</p>
              <div className="flex items-center gap-2 mt-4 flex-wrap">
                {project.tools.map((tool) => (
                  <span key={tool} className="glass-purple text-xs text-accent-purple px-3 py-1 rounded-full">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main Work ────────────────────────────────────────────────────────────────
export default function Work() {
  const [openProject, setOpenProject] = useState(null);
  const [headerRef, headerInView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section
      id="work"
      className="section-padding"
      style={{ background: 'var(--bg-section)' }}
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
          <p className="section-label mb-4">— Featured Projects</p>
          <h2 className="font-display text-display-lg font-bold">
            Work That{' '}
            <span className="gradient-text italic">Speaks for Itself</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto mt-4 text-base">
            A selection of edits showcasing different styles, techniques, and creative directions.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={setOpenProject}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  );
}
