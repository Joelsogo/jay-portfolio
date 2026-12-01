import {
  FiSearch, FiFileText, FiCheckCircle, FiDatabase,
  FiGitBranch, FiCode, FiLayers, FiShield,
  FiClipboard, FiMessageSquare, FiSettings, FiBarChart2,
  FiMonitor, FiRefreshCw
} from 'react-icons/fi'

const tools = [
  { icon: <FiSearch size={15} />, label: 'Issue Investigation' },
  { icon: <FiClipboard size={15} />, label: 'Ticketing / Helpdesk' },
  { icon: <FiFileText size={15} />, label: 'Evidence Docs' },
  { icon: <FiCheckCircle size={15} />, label: 'QA Review' },
  { icon: <FiRefreshCw size={15} />, label: 'Regression Checks' },
  { icon: <FiCode size={15} />, label: 'Postman / APIs' },
  { icon: <FiMonitor size={15} />, label: 'Browser DevTools' },
  { icon: <FiDatabase size={15} />, label: 'Excel / Sheets' },
  { icon: <FiGitBranch size={15} />, label: 'Git / GitHub' },
  { icon: <FiLayers size={15} />, label: 'React / TypeScript' },
  { icon: <FiShield size={15} />, label: 'Security Awareness' },
  { icon: <FiBarChart2 size={15} />, label: 'Operational Reporting' },
  { icon: <FiMessageSquare size={15} />, label: 'Stakeholder Updates' },
  { icon: <FiSettings size={15} />, label: 'Process Improvement' },
]

const values = [
  {
    icon: '\u{1F50D}',
    title: 'Investigation & Troubleshooting',
    desc: 'Reproduce defects, separate symptoms from root causes, capture evidence, and produce clear findings for engineering handoffs.',
  },
  {
    icon: '\u{1F4CB}',
    title: 'Functional & Regression QA',
    desc: 'Validate expected vs actual behaviour across workflows, re-test fixes, and reduce recurring issues through structured checks.',
  },
  {
    icon: '\u{1F517}',
    title: 'API & Integration Checks',
    desc: 'Verify request/response behaviour with Postman and related tools, document failures, and support reliable integrations.',
  },
  {
    icon: '\u{1F4CA}',
    title: 'Documentation & Reporting',
    desc: 'Write precise tickets, escalation notes, and operational summaries so teams can act on accurate, evidence-based information.',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Capabilities</span>
          <h2>Technological Foundation</h2>
          <p>
            The modern tools and methods I use to investigate issues, verify quality,
            and deliver reliable outcomes for product and support teams.
          </p>
        </div>

        <div className="tools reveal reveal-delay-1">
          {tools.map((t) => (
            <span key={t.label} className="tag">
              {t.icon} {t.label}
            </span>
          ))}
        </div>

        <div className="beyond reveal reveal-delay-2">
          <h3>Beyond Just Bug Reports</h3>
          <p>
            I provide structured quality solutions — applying analytical principles to investigate
            issues, improve documentation, validate fixes, and support dependable product delivery
            across support and engineering teams.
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
          display: flex; flex-wrap: wrap; gap: 0.5rem;
          margin-bottom: clamp(2.25rem, 5vw, 2.85rem);
        }
        .beyond { margin-bottom: 1.85rem; max-width: 40rem; }
        .beyond h3 {
          font-size: clamp(1.2rem, 2.5vw, 1.4rem);
          font-weight: 700; letter-spacing: -0.025em; margin-bottom: 0.55rem;
        }
        .beyond p { color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7; }
        .value-grid { display: grid; gap: 1rem; grid-template-columns: 1fr; }
        .value { padding: 1.45rem 1.4rem; }
        .value:hover { transform: translateY(-3px); }
        .v-icon {
          display: grid; place-items: center;
          width: 44px; height: 44px; border-radius: 12px;
          background: var(--accent-soft); margin-bottom: 1rem; font-size: 1.2rem;
        }
        .value h4 {
          font-size: 0.98rem; font-weight: 650; margin-bottom: 0.45rem; letter-spacing: -0.015em;
        }
        .value p { color: var(--text-secondary); font-size: 0.875rem; line-height: 1.65; }
        @media (min-width: 640px) { .value-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 960px) { .value-grid { grid-template-columns: repeat(4, 1fr); } }
      `}</style>
    </section>
  )
}
