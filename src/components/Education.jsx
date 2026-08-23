import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBook, FiAward, FiCalendar, FiMapPin } from 'react-icons/fi';

// ─── Education Data ───────────────────────────────────────────────────────────
const educationData = [
  {
    id: 'btech',
    degree: 'B.Tech — Computer Science Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'Sreenidhi Institute of Science & Technology',
    location: 'Hyderabad, Telangana',
    period: '2025 – 2029',
    status: '2nd Year Student',
    icon: <FiBook size={22} />,
    accent: 'accent-purple',
    highlights: [
      'Core focus: AI & ML algorithms, data structures, computer vision',
      'Learning Python, mathematics for ML, and neural network fundamentals',
      'Balancing technical studies with creative video editing practice',
    ],
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (12th Grade)',
    specialization: 'Science Stream (MPC)',
    institution: 'Pinegrove Junior College',
    location: 'Telangana',
    period: '2023 – 2025',
    status: 'Completed',
    icon: <FiAward size={22} />,
    accent: 'accent-blue',
    highlights: [
      'Completed senior secondary education in Mathematics, Physics & Chemistry',
      'Developed strong analytical and problem-solving foundations',
      'Began self-directed exploration of video editing alongside academics',
    ],
  },
];

// ─── Education Card ───────────────────────────────────────────────────────────
function EducationCard({ edu, index }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.15, ease: 'easeOut' }}
      className="relative"
    >
      {/* Connector line (decorative, desktop) */}
      <div className="hidden md:block absolute left-1/2 top-8 w-px h-full bg-gradient-to-b from-accent-purple/30 to-transparent -z-10" />

      <div className="card p-6 md:p-8 group hover:border-accent-purple/25 transition-colors relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: edu.accent === 'accent-purple' ? 'rgba(123,92,246,0.08)' : 'rgba(59,130,246,0.08)' }}
        />

        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          {/* Icon */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: edu.accent === 'accent-purple'
                ? 'rgba(123,92,246,0.15)'
                : 'rgba(59,130,246,0.15)',
              color: edu.accent === 'accent-purple' ? '#7B5CF6' : '#3B82F6',
            }}
          >
            {edu.icon}
          </div>

          <div className="flex-1">
            {/* Top row */}
            <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
              <div>
                <h3 className="font-display text-xl font-bold text-text-primary leading-tight">
                  {edu.degree}
                </h3>
                <p
                  className="text-sm font-semibold mt-0.5"
                  style={{ color: edu.accent === 'accent-purple' ? '#7B5CF6' : '#3B82F6' }}
                >
                  {edu.specialization}
                </p>
              </div>
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full flex-shrink-0"
                style={{
                  background: edu.accent === 'accent-purple' ? 'rgba(123,92,246,0.15)' : 'rgba(59,130,246,0.15)',
                  color: edu.accent === 'accent-purple' ? '#9d7cff' : '#60a5fa',
                }}
              >
                {edu.status}
              </span>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap gap-4 mb-4 text-text-muted text-sm">
              <div className="flex items-center gap-1.5">
                <FiBook size={13} />
                <span>{edu.institution}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiMapPin size={13} />
                <span>{edu.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiCalendar size={13} />
                <span>{edu.period}</span>
              </div>
            </div>

            {/* Highlights */}
            <ul className="flex flex-col gap-2">
              {edu.highlights.map((hl, i) => (
                <li key={i} className="flex items-start gap-2.5 text-text-secondary text-sm">
                  <span
                    className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: edu.accent === 'accent-purple' ? '#7B5CF6' : '#3B82F6' }}
                  />
                  {hl}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Education ────────────────────────────────────────────────────────────
export default function Education() {
  const [headerRef, headerInView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section
      id="education"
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
          <p className="section-label mb-4">— Academic Path</p>
          <h2 className="font-display text-display-lg font-bold">
            Education &{' '}
            <span className="gradient-text italic">Background</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto mt-4 text-base">
            Grounded in technology, driven by creativity — building the bridge between 
            computer science and the art of visual storytelling.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          {educationData.map((edu, i) => (
            <EducationCard key={edu.id} edu={edu} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
