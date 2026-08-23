import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiDavinciresolve, SiAudacity,
  SiC, SiHtml5, SiCss, SiJavascript, SiGithub,
} from 'react-icons/si';
import {
  FiFilm, FiSliders, FiScissors, FiMusic, FiZap,
  FiEye, FiClock, FiTarget, FiBriefcase, FiUsers, FiMessageCircle, FiTrendingUp,
  FiVideo, FiCode, FiLayers, FiImage, FiTool,
} from 'react-icons/fi';

// ─── Skill Data ───────────────────────────────────────────────────────────────
const skillGroups = [
  {
    id: 'video',
    label: 'Video Editing',
    color: 'from-accent-purple/20 to-accent-blue/10',
    borderColor: 'border-accent-purple/20',
    accentColor: 'text-accent-purple',
    skills: [
      { name: 'DaVinci Resolve', icon: <SiDavinciresolve size={18} /> },
      { name: 'Video Editing', icon: <FiScissors size={18} /> },
      { name: 'Color Correction', icon: <FiSliders size={18} /> },
      { name: 'Color Grading', icon: <FiEye size={18} /> },
      { name: 'Video Transitions', icon: <FiZap size={18} /> },
      { name: 'Audio Editing', icon: <FiMusic size={18} /> },
      { name: 'Sound FX & Music Sync', icon: <FiMusic size={18} /> },
      { name: 'Basic Motion Graphics', icon: <FiFilm size={18} /> },
      { name: 'Cutting & Pacing', icon: <FiScissors size={18} /> },
      { name: 'Short-Form Editing', icon: <FiVideo size={18} /> },
    ],
  },
  {
    id: 'technical',
    label: 'Technical',
    color: 'from-accent-blue/20 to-accent-purple/10',
    borderColor: 'border-accent-blue/20',
    accentColor: 'text-accent-blue',
    skills: [
      { name: 'C', icon: <SiC size={18} /> },
      { name: 'HTML', icon: <SiHtml5 size={18} /> },
      { name: 'CSS', icon: <SiCss size={18} /> },
      { name: 'JavaScript', icon: <SiJavascript size={18} /> },
      { name: 'VS Code', icon: <FiCode size={18} /> },
      { name: 'GitHub', icon: <SiGithub size={18} /> },
    ],
  },
  {
    id: 'soft',
    label: 'Soft Skills',
    color: 'from-purple-900/20 to-slate-900/10',
    borderColor: 'border-purple-500/15',
    accentColor: 'text-accent-purple-light',
    skills: [
      { name: 'Creativity', icon: <FiZap size={18} /> },
      { name: 'Time Management', icon: <FiClock size={18} /> },
      { name: 'Attention to Detail', icon: <FiTarget size={18} /> },
      { name: 'Problem Solving', icon: <FiBriefcase size={18} /> },
      { name: 'Teamwork', icon: <FiUsers size={18} /> },
      { name: 'Communication', icon: <FiMessageCircle size={18} /> },
      { name: 'Quick Learning', icon: <FiTrendingUp size={18} /> },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    color: 'from-slate-800/40 to-slate-900/20',
    borderColor: 'border-white/8',
    accentColor: 'text-text-secondary',
    skills: [
      { name: 'DaVinci Resolve', icon: <SiDavinciresolve size={18} /> },
      { name: 'Adobe Premiere Pro', icon: <FiLayers size={18} /> },
      { name: 'After Effects', icon: <FiZap size={18} /> },
      { name: 'Photoshop', icon: <FiImage size={18} /> },
      { name: 'Audacity', icon: <SiAudacity size={18} /> },
    ],
  },
];

// ─── Skill Item ───────────────────────────────────────────────────────────────
function SkillItem({ name, icon, accentColor }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className="flex items-center gap-2.5 glass rounded-lg px-3 py-2.5 cursor-default border border-white/5 hover:border-white/10 transition-colors"
    >
      <span className={accentColor}>{icon}</span>
      <span className="text-sm text-text-secondary group-hover:text-text-primary">{name}</span>
    </motion.div>
  );
}

// ─── Skill Group Card ─────────────────────────────────────────────────────────
function SkillGroupCard({ group, index }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className={`card bg-gradient-to-br ${group.color} border ${group.borderColor} p-6 group`}
    >
      <h3 className={`text-sm font-bold tracking-widest uppercase mb-5 ${group.accentColor}`}>
        {group.label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <SkillItem
            key={skill.name}
            name={skill.name}
            icon={skill.icon}
            accentColor={group.accentColor}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─── Main Skills ──────────────────────────────────────────────────────────────
export default function Skills() {
  const [headerRef, headerInView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section
      id="skills"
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
          <p className="section-label mb-4">— My Toolkit</p>
          <h2 className="font-display text-display-lg font-bold">
            Skills &{' '}
            <span className="gradient-text italic">Expertise</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto mt-4 text-base">
            A curated set of tools and skills I use to bring creative visions to life —
            from the edit bay to the terminal.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => (
            <SkillGroupCard key={group.id} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
