import {
  FiSearch, FiFileText, FiCheckCircle, FiDatabase,
  FiGitBranch, FiCode, FiLayers, FiShield,
  FiClipboard, FiMessageSquare, FiSettings, FiBarChart2
} from 'react-icons/fi'

const tools = [
  { icon: <FiSearch size={16} />, label: 'Investigation' },
  { icon: <FiFileText size={16} />, label: 'Documentation' },
  { icon: <FiCheckCircle size={16} />, label: 'QA Review' },
  { icon: <FiDatabase size={16} />, label: 'Excel / Sheets' },
  { icon: <FiGitBranch size={16} />, label: 'Git / GitHub' },
  { icon: <FiCode size={16} />, label: 'Postman / API' },
  { icon: <FiLayers size={16} />, label: 'React / TS' },
  { icon: <FiShield size={16} />, label: 'Cybersecurity' },
  { icon: <FiClipboard size={16} />, label: 'Ticketing' },
  { icon: <FiMessageSquare size={16} />, label: 'Support Ops' },
  { icon: <FiSettings size={16} />, label: 'Process Design' },
  { icon: <FiBarChart2 size={16} />, label: 'Reporting' },
]

const values = [
  {
    icon: '\u{1F50D}',
    title: 'Issue Investigation',
    desc: 'Reproduce defects, separate symptoms from root causes, and capture evidence for clear engineering handoffs.',
  },
  {
    icon: '\u{1F4DD}',
    title: 'Evidence Documentation',
    desc: 'Write precise, structured reports with steps, expected vs actual results, and resolution status.',
  },
  {
    icon: '\u2705',
    title: 'Quality Assurance',
    desc: 'Validate fixes, check consistency across systems, and reduce recurring issues through process feedback.',
  },
  {
    icon: '\u{1F9E0}',
    title: 'Evaluation & Research',
    desc: 'Apply analytical reasoning and written precision to research tasks and evaluation of outputs and workflows.',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Capabilities</span>
          <h2>Technological Foundation</h2>
          <p>The modern tools and methods I use to investigate, document, and deliver quality outcomes.</p>
        </div>

        <div className="tools reveal reveal-delay-1">
          {tools.map((t) => (
            <span key={t.label} className="tag">
              {t.icon} {t.label}
            </span>
          ))}
        </div>

        <div className="beyond reveal reveal-delay-2">
          <h3>Beyond Just Testing</h3>
          <p>
            I provide structured quality solutions — applying analytical principles to investigate issues,
            improve documentation, and support reliable product delivery.
          </p>
        </div>

        <div className="value-grid">
          {values.map((v, i) => (
            <article key={v.title} className={`card value reveal reveal-delay-${(i % 4) + 1}`}>
              <span className="v-icon">{v.icon}</span>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .tools {
          display: flex; flex-wrap: wrap; gap: 0.55rem;
          margin-bottom: 2.75rem;
        }
        .beyond {
          margin-bottom: 1.75rem;
          max-width: 640px;
        }
        .beyond h3 {
          font-size: 1.35rem; font-weight: 700; letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
        }
        .beyond p { color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7; }
        .value-grid {
          display: grid; gap: 1rem;
          grid-template-columns: 1fr;
        }
        .value { padding: 1.4rem 1.35rem; }
        .value:hover { transform: translateY(-3px); }
        .v-icon {
          display: grid; place-items: center;
          width: 42px; height: 42px; border-radius: 12px;
          background: var(--accent-soft); margin-bottom: 0.9rem;
          font-size: 1.15rem;
        }
        .value h4 {
          font-size: 1rem; font-weight: 650; margin-bottom: 0.4rem;
          letter-spacing: -0.01em;
        }
        .value p {
          color: var(--text-secondary); font-size: 0.88rem; line-height: 1.6;
        }
        @media (min-width: 640px) {
          .value-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 960px) {
          .value-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
    </section>
  )
}
