const certs = [
  {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google / Coursera',
    year: '09/2026',
    color: 'linear-gradient(135deg, #4285F4 0%, #34A853 100%)',
  },
  {
    title: 'Certified Professional in Project Management',
    issuer: 'CPPM · GAQM',
    year: 'Certificate',
    color: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
  },
  {
    title: 'Executive Diploma in Operations Management',
    issuer: 'Professional Diploma',
    year: 'Certificate',
    color: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  },
  {
    title: 'Professional Certificate in Office Administration',
    issuer: 'Management Certificate',
    year: 'Certificate',
    color: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  },
  {
    title: 'Using AI for Customer Service Managers',
    issuer: 'AI / Service Ops',
    year: 'Certificate',
    color: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
  },
  {
    title: 'IT Deployments – Business & Technical Support',
    issuer: 'Planning Certificate',
    year: 'Certificate',
    color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  },
]

export default function Certifications() {
  return (
    <section id="certificates" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Credentials</span>
          <h2>My Certifications</h2>
          <p>Professional certificates supporting quality, operations, and technical work.</p>
        </div>

        <div className="grid">
          {certs.map((c, i) => (
            <article key={c.title} className={`card cert reveal reveal-delay-${(i % 3) + 1}`}>
              <div className="banner" style={{ background: c.color }} />
              <div className="body">
                <h3>{c.title}</h3>
                <div className="meta">
                  <span>{c.issuer}</span>
                  <span className="year">{c.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .grid {
          display: grid; gap: 1rem;
          grid-template-columns: 1fr;
        }
        .cert { overflow: hidden; padding: 0; }
        .cert:hover { transform: translateY(-3px); }
        .banner { height: 8px; width: 100%; }
        .body { padding: 1.2rem 1.3rem 1.35rem; }
        .cert h3 {
          font-size: 0.95rem; font-weight: 650; letter-spacing: -0.01em;
          margin-bottom: 0.65rem; line-height: 1.35;
        }
        .meta {
          display: flex; justify-content: space-between; gap: 0.5rem;
          font-size: 0.8rem; color: var(--text-muted);
        }
        .year {
          color: var(--accent); font-weight: 600; white-space: nowrap;
        }
        @media (min-width: 640px) {
          .grid { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 960px) {
          .grid { grid-template-columns: 1fr 1fr 1fr; }
        }
      `}</style>
    </section>
  )
}
