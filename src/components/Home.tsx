import { FiArrowUpRight, FiDownload } from 'react-icons/fi'
import type { SectionId } from '../App'
import { PORTRAIT_SRC } from '../portraitData'

interface Props {
  onNavigate: (id: SectionId) => void
}

export default function Home({ onNavigate }: Props) {
  return (
    <section id="home" className="section hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="copy">
            <p className="status reveal">
              <span className="status-dot" />
              Available for new projects
            </p>
            <h1 className="reveal reveal-delay-1">
              Hi, I&apos;m <span>Joel.</span>
            </h1>
            <p className="role reveal reveal-delay-1">
              A <strong>Quality Assurance Engineer &amp; Troubleshooting Officer</strong> based in Nigeria.
              I investigate issues rigorously, document evidence clearly, and deliver precise written
              evaluations — turning complex product problems into clear, actionable findings.
            </p>
            <div className="actions reveal reveal-delay-2">
              <button className="btn btn-primary" onClick={() => onNavigate('contact')}>
                Contact Me <FiArrowUpRight size={16} />
              </button>
              <a
                className="btn btn-ghost"
                href="https://www.linkedin.com/in/joel-oluwasogo-563257179/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiDownload size={15} /> Download CV
              </a>
            </div>
          </div>

          <div className="portrait reveal reveal-delay-2">
            <div className="frame">
              <img
                className="photo"
                src={PORTRAIT_SRC}
                alt="Joel Oluwasogo"
                onError={(e) => {
                  const el = e.currentTarget
                  el.style.display = 'none'
                  const fallback = el.nextElementSibling as HTMLElement | null
                  if (fallback) fallback.style.display = 'grid'
                }}
              />
              <div className="avatar-fallback" aria-hidden>
                <span>JO</span>
              </div>
              <div className="badge">
                <strong>QA / Troubleshooting Officer</strong>
                <span>Credlock Nigeria Limited</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: clamp(2rem, 5vw, 3.25rem);
          padding-bottom: clamp(2.5rem, 5vw, 3.5rem);
          min-height: calc(100dvh - var(--header-h) - 16px);
          display: flex;
          align-items: center;
        }
        .hero-grid {
          display: grid;
          gap: clamp(2rem, 5vw, 3.25rem);
          align-items: center;
        }
        .status {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          padding: 0.42rem 0.9rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: rgba(255,255,255,0.02);
        }
        .status-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #34d399;
          box-shadow: 0 0 10px rgba(52, 211, 153, 0.65);
        }
        h1 {
          font-size: clamp(2.55rem, 7.5vw, 3.85rem);
          font-weight: 800;
          letter-spacing: -0.045em;
          line-height: 1.05;
          margin-bottom: 1.2rem;
        }
        h1 span {
          background: linear-gradient(135deg, #8b9bff 0%, #5eead4 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .role {
          color: var(--text-secondary);
          font-size: clamp(0.98rem, 2vw, 1.08rem);
          line-height: 1.75;
          max-width: 34rem;
          margin-bottom: 1.85rem;
        }
        .role strong { color: var(--text); font-weight: 650; }
        .actions { display: flex; flex-wrap: wrap; gap: 0.85rem; }
        .portrait { display: flex; justify-content: center; }
        .frame {
          position: relative;
          width: min(100%, 340px);
          aspect-ratio: 1;
          border-radius: 24px;
          background: linear-gradient(160deg, #1a1f2b 0%, #0f1218 100%);
          border: 1px solid var(--border);
          box-shadow: 0 30px 60px rgba(0,0,0,0.45);
          overflow: hidden;
        }
        .photo {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; object-position: center top; z-index: 1;
        }
        .avatar-fallback {
          position: absolute; inset: 0; z-index: 0;
          display: none; place-items: center;
          background:
            radial-gradient(circle at 30% 20%, rgba(124,140,255,0.18), transparent 45%),
            radial-gradient(circle at 80% 80%, rgba(94,234,212,0.1), transparent 40%),
            linear-gradient(160deg, #1a1f2b 0%, #0f1218 100%);
        }
        .avatar-fallback span {
          width: 140px; height: 140px; border-radius: 50%;
          background: linear-gradient(135deg, #6c7cff, #5eead4);
          display: grid; place-items: center;
          font-size: 2.4rem; font-weight: 800; color: #0b0d12;
          box-shadow: 0 12px 40px rgba(124,140,255,0.35);
        }
        .badge {
          position: absolute; bottom: 1rem; left: 1rem; right: 1rem; z-index: 2;
          padding: 0.8rem 1rem; border-radius: 14px;
          background: rgba(11, 13, 18, 0.78);
          backdrop-filter: blur(14px);
          border: 1px solid var(--border);
        }
        .badge strong { display: block; font-size: 0.84rem; margin-bottom: 0.15rem; letter-spacing: -0.01em; }
        .badge span { font-size: 0.74rem; color: var(--text-muted); }
        @media (min-width: 900px) {
          .hero-grid { grid-template-columns: 1.15fr 0.95fr; gap: 3.5rem; }
          .portrait { justify-content: flex-end; }
          .frame { width: 380px; }
        }
      `}</style>
    </section>
  )
}
