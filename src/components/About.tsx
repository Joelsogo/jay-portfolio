export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="portrait-side reveal">
            <div className="photo-card">
              <div className="initials">JO</div>
              <div className="meta">
                <strong>Joel Oluwasogo</strong>
                <span>QA & Evaluation Specialist</span>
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
                Analytical engineering graduate with experience in quality assurance, technical
                investigation, customer issue analysis, operational reporting, and structured
                documentation.
              </p>
              <p>
                Skilled at breaking down complex issues, verifying information, recording evidence,
                and communicating clear explanations. Interested in research, critical thinking, and
                evaluating AI-generated outputs with reliable, well-supported written evaluation.
              </p>
            </div>
            <div className="facts reveal reveal-delay-2">
              <div className="fact"><span>Location</span><strong>Ilorin, Nigeria</strong></div>
              <div className="fact"><span>Email</span><strong>joeloluwasogo@gmail.com</strong></div>
              <div className="fact"><span>Education</span><strong>B.Eng, University of Ilorin</strong></div>
              <div className="fact"><span>Focus</span><strong>QA · Research · Evaluation</strong></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid; gap: 2rem; align-items: center;
        }
        .photo-card {
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: var(--radius-xl); padding: 1.75rem;
          text-align: center;
          box-shadow: var(--shadow);
        }
        .initials {
          width: 120px; height: 120px; margin: 0 auto 1.25rem;
          border-radius: 50%;
          background: linear-gradient(135deg, #6c7cff, #5eead4);
          display: grid; place-items: center;
          font-size: 2rem; font-weight: 800; color: #0b0d12;
        }
        .meta strong { display: block; font-size: 1.05rem; margin-bottom: 0.25rem; }
        .meta span { color: var(--text-muted); font-size: 0.85rem; }
        .body p {
          color: var(--text-secondary); font-size: 0.98rem; line-height: 1.75;
          margin-bottom: 1rem;
        }
        .facts {
          display: grid; gap: 0.65rem;
          margin-top: 1.5rem;
        }
        .fact {
          display: flex; justify-content: space-between; gap: 1rem;
          padding: 0.7rem 0.9rem; border-radius: 12px;
          background: var(--bg-card); border: 1px solid var(--border);
          font-size: 0.88rem;
        }
        .fact span { color: var(--text-muted); }
        .fact strong { font-weight: 600; text-align: right; }
        @media (min-width: 800px) {
          .about-grid { grid-template-columns: 280px 1fr; gap: 3rem; }
        }
      `}</style>
    </section>
  )
}
