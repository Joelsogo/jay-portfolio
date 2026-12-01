const jobs = [
  {
    role: 'Quality Assurance Engineer / Troubleshooting Officer',
    company: 'Credlock Nigeria Limited',
    period: '09/2026 – Present',
    points: [
      'Investigate engineering tickets, distinguish symptoms from verified findings, and identify missing information.',
      'Document reproduction steps, expected and actual outcomes, evidence, and resolution status.',
      'Escalate evidence-backed defects to engineering and assist with validation of fixes.',
      'Identify recurring issues and recommend documentation and process improvements.',
    ],
  },
  {
    role: 'Technical Support Officer – Customer Support',
    company: 'Credlock Nigeria Limited',
    period: '07/2026 – 09/2026',
    points: [
      'Investigated customer-reported technical issues against expected workflows.',
      'Prepared clear escalations and communicated findings to support colleagues and teams.',
    ],
  },
  {
    role: 'Collection Officer / Customer Support',
    company: 'Credlock Nigeria Limited',
    period: '01/2026 – 06/2026',
    points: [
      'Reviewed payment enquiries and account records; maintained accurate case notes.',
      'Prepared operational summaries and handled sensitive information with confidentiality.',
    ],
  },
  {
    role: 'Client Support Specialist (SaaS)',
    company: 'Freelance',
    period: '01/2023 – Present',
    points: [
      'Managed support tickets, analysed issues, documented steps and outcomes.',
      'Quality-checked client-facing reports and improved data accuracy processes.',
    ],
  },
  {
    role: 'Data Engineering Intern',
    company: 'Transmission Company of Nigeria',
    period: '05/2023 – 04/2024',
    points: [
      'Cleaned and organised datasets, checked consistency, and supported ad-hoc analysis.',
    ],
  },
  {
    role: 'HR Business Partner',
    company: 'IT Explorer',
    period: '01/2019 – 12/2022',
    points: [
      'Maintained employee records, responded to enquiries, and coordinated training documentation.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Career</span>
          <h2>Professional Experience</h2>
          <p>Roles focused on investigation, quality, support operations, and structured reporting.</p>
        </div>

        <div className="timeline">
          {jobs.map((job, i) => (
            <article key={i} className={`card job reveal reveal-delay-${Math.min(i + 1, 4)}`}>
              <div className="head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="company">{job.company}</p>
                </div>
                <time>{job.period}</time>
              </div>
              <ul>
                {job.points.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="edu card reveal">
          <h3>Education</h3>
          <p className="degree">B.Eng., Electrical &amp; Electronics Engineering</p>
          <p className="school">University of Ilorin · 2022</p>
        </div>
      </div>

      <style>{`
        .timeline { display: grid; gap: 1rem; margin-bottom: 1.5rem; }
        .job { padding: 1.4rem 1.45rem; }
        .job:hover { transform: translateY(-3px); }
        .head {
          display: flex; flex-wrap: wrap; justify-content: space-between;
          gap: 0.5rem 1rem; margin-bottom: 0.85rem;
        }
        .job h3 { font-size: 1rem; font-weight: 650; margin-bottom: 0.2rem; letter-spacing: -0.01em; }
        .company { color: var(--accent); font-size: 0.875rem; font-weight: 550; }
        time {
          font-size: 0.76rem; color: var(--text-muted); white-space: nowrap;
          padding: 0.25rem 0.65rem; border-radius: 8px;
          background: var(--bg-elevated); border: 1px solid var(--border);
          height: fit-content;
        }
        .job ul li {
          color: var(--text-secondary); font-size: 0.9rem; line-height: 1.55;
          padding: 0.28rem 0 0.28rem 1.05rem; position: relative;
        }
        .job ul li::before {
          content: ''; position: absolute; left: 0; top: 0.7rem;
          width: 5px; height: 5px; border-radius: 50%; background: var(--accent);
        }
        .edu { padding: 1.4rem 1.45rem; }
        .edu h3 {
          font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--accent); margin-bottom: 0.7rem;
        }
        .degree { font-weight: 650; margin-bottom: 0.2rem; }
        .school { color: var(--text-secondary); font-size: 0.9rem; }
      `}</style>
    </section>
  )
}
