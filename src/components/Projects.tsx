import { FiExternalLink, FiGithub } from 'react-icons/fi'

const projects = [
  {
    title: 'QA Ticket Investigation System',
    desc: 'Structured workflows for engineering tickets: reproduction steps, evidence capture, defect escalation, and resolution tracking at Credlock.',
    tags: ['QA', 'Documentation', 'Process'],
    type: 'Professional',
    color: 'linear-gradient(135deg, #6c7cff 0%, #3b4bcc 100%)',
  },
  {
    title: 'Personal Portfolio (React)',
    desc: 'Mobile-first professional portfolio built with React, TypeScript, and Vite for recruiters and evaluation specialist applications.',
    tags: ['React', 'TypeScript', 'Vite'],
    type: 'Open source',
    github: 'https://github.com/Joelsogo/jay-portfolio',
    color: 'linear-gradient(135deg, #5eead4 0%, #0d9488 100%)',
  },
  {
    title: 'Task Manager',
    desc: 'Web-based task management interface for organising work items, priorities, and status tracking.',
    tags: ['HTML', 'JavaScript', 'UI'],
    type: 'Open source',
    github: 'https://github.com/Joelsogo/Task-manager',
    color: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
  },
  {
    title: 'Junior Frontend Take-Home',
    desc: 'Completed take-home assignment demonstrating frontend implementation, component structure, and attention to requirements.',
    tags: ['JavaScript', 'Frontend'],
    type: 'Assignment',
    github: 'https://github.com/Joelsogo/Junior-Frontend-Take-Home-Assignment',
    color: 'linear-gradient(135deg, #f472b6 0%, #db2777 100%)',
  },
  {
    title: 'Weather App',
    desc: 'Client-side weather interface consuming external APIs, with responsive layout and clear data presentation.',
    tags: ['CSS', 'API', 'UI'],
    type: 'Open source',
    github: 'https://github.com/Joelsogo/weather-app',
    color: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)',
  },
  {
    title: 'Ecommerce UI',
    desc: 'Product listing and storefront layout focused on clean structure, responsive design, and usable navigation.',
    tags: ['CSS', 'HTML', 'UI'],
    type: 'Open source',
    github: 'https://github.com/Joelsogo/Ecommerce',
    color: 'linear-gradient(135deg, #fb923c 0%, #ea580c 100%)',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Portfolio</span>
          <h2>Featured Projects</h2>
          <p>Professional workflows and selected technical work.</p>
        </div>

        <div className="grid">
          {projects.map((p, i) => (
            <article key={p.title} className={`card project reveal reveal-delay-${(i % 3) + 1}`}>
              <div className="thumb" style={{ background: p.color }}>
                <span className="type-label">{p.type}</span>
              </div>
              <div className="body">
                <div className="top">
                  <h3>{p.title}</h3>
                  <div className="links">
                    {p.github && (
                      <>
                        <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                          <FiGithub size={16} />
                        </a>
                        <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="Open">
                          <FiExternalLink size={16} />
                        </a>
                      </>
                    )}
                  </div>
                </div>
                <p>{p.desc}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .grid {
          display: grid; gap: 1.15rem;
          grid-template-columns: 1fr;
        }
        .project {
          overflow: hidden; display: flex; flex-direction: column;
          padding: 0;
        }
        .project:hover { transform: translateY(-4px); }
        .thumb {
          height: 120px; position: relative;
          display: flex; align-items: flex-end; padding: 0.85rem 1rem;
        }
        .type-label {
          font-size: 0.68rem; font-weight: 700; letter-spacing: 0.06em;
          text-transform: uppercase; color: rgba(255,255,255,0.9);
          background: rgba(0,0,0,0.25); padding: 0.25rem 0.6rem; border-radius: 999px;
        }
        .body { padding: 1.25rem 1.35rem 1.4rem; flex: 1; display: flex; flex-direction: column; }
        .top {
          display: flex; justify-content: space-between; align-items: flex-start;
          gap: 0.5rem; margin-bottom: 0.5rem;
        }
        .project h3 {
          font-size: 1.02rem; font-weight: 650; letter-spacing: -0.015em;
        }
        .links { display: flex; gap: 0.45rem; flex-shrink: 0; }
        .links a {
          width: 32px; height: 32px; border-radius: 9px;
          display: grid; place-items: center; color: var(--text-muted);
          transition: color 0.2s, background 0.2s;
        }
        .links a:hover { color: var(--accent); background: var(--accent-soft); }
        .project p {
          color: var(--text-secondary); font-size: 0.88rem; line-height: 1.6;
          margin-bottom: 1rem; flex: 1;
        }
        .tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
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
