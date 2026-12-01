import { PORTRAIT_SRC } from '../portraitData'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="portrait-side reveal">
            <div className="photo-card">
              <img
                className="photo"
                src={PORTRAIT_SRC}
                alt="Joel Oluwasogo"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const fb = e.currentTarget.nextElementSibling as HTMLElement | null
                  if (fb) fb.style.display = 'grid'
                }}
              />
              <div className="initials" aria-hidden>JO</div>
              <div className="meta">
                <strong>Joel Oluwasogo</strong>
                <span>QA Engineer · Troubleshooting Officer</span>
              </div>
            </div>
          </div>

          <div className="content">
            <div className="section-head reveal">
              <span className="eyebrow">About</span>
              <h2>Turning complex problems into clear solutions.</h2>
            </div>
            <div className="body reveal reveal-delay-1">
              <p>
                Analytical engineering graduate and Quality Assurance / Troubleshooting Officer at
                Credlock Nigeria Limited. I specialise in investigating technical issues, verifying
                reported behaviour against expected workflows, and documenting evidence so teams can
                resolve defects with confidence.
              </p>
              <p>
                My work spans ticket investigation, regression validation, customer-facing technical
                support, and structured operational reporting. I am also building capability in
                research and evaluation — applying the same attention to detail and written precision
                to assessing outputs and processes.
              </p>
              <p>
                I care about clarity: accurate findings, reproducible steps, and communication that
                helps engineering, support, and stakeholders move forward without ambiguity.
              </p>
            </div>
            <div className="facts reveal reveal-delay-2">
              <div className="fact"><span>Location</span><strong>Ilorin, Nigeria</strong></div>
              <div className="fact"><span>Email</span><strong>joeloluwasogo@gmail.com</strong></div>
              <div className="fact"><span>Education</span><strong>B.Eng, University of Ilorin</strong></div>
              <div className="fact"><span>Focus</span><strong>QA · Troubleshooting · Evaluation</strong></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid { display: grid; gap: 2.25rem; align-items: center; }
        .photo-card {
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: var(--radius-xl); padding: 1.5rem; text-align: center;
          box-shadow: var(--shadow); overflow: hidden;
        }
        .photo {
          width: 140px; height: 140px; margin: 0 auto 1.15rem; border-radius: 50%;
          object-fit: cover; object-position: center top;
          border: 3px solid rgba(124, 140, 255, 0.25);
        }
        .initials {
          display: none; width: 140px; height: 140px; margin: 0 auto 1.15rem;
          border-radius: 50%; background: linear-gradient(135deg, #6c7cff, #5eead4);
          place-items: center; font-size: 2rem; font-weight: 800; color: #0b0d12;
        }
        .meta strong { display: block; font-size: 1.05rem; margin-bottom: 0.25rem; letter-spacing: -0.015em; }
        .meta span { color: var(--text-muted); font-size: 0.85rem; }
        .body p {
          color: var(--text-secondary); font-size: 0.98rem; line-height: 1.75; margin-bottom: 1.05rem;
        }
        .body p:last-child { margin-bottom: 0; }
        .facts { display: grid; gap: 0.65rem; margin-top: 1.6rem; }
        .fact {
          display: flex; justify-content: space-between; gap: 1rem;
          padding: 0.75rem 1rem; border-radius: 12px;
          background: var(--bg-card); border: 1px solid var(--border); font-size: 0.88rem;
        }
        .fact span { color: var(--text-muted); }
        .fact strong { font-weight: 600; text-align: right; letter-spacing: -0.01em; }
        @media (min-width: 800px) {
          .about-grid { grid-template-columns: 280px 1fr; gap: 3.25rem; }
        }
      `}</style>
    </section>
  )
}
