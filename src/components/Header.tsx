import { useState, useEffect } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import type { SectionId } from '../App'

const links: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'certificates', label: 'Certificates' },
]

interface Props {
  active: SectionId
  onNavigate: (id: SectionId) => void
}

export default function Header({ active, onNavigate }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container inner">
        <button className="logo" onClick={() => onNavigate('home')} aria-label="Home">
          <span className="dot" />
          Available for new projects
        </button>

        <nav className={`nav ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <button
              key={l.id}
              className={`link ${active === l.id ? 'active' : ''}`}
              onClick={() => { onNavigate(l.id); setOpen(false) }}
            >
              {l.label}
            </button>
          ))}
          <button
            className="btn btn-primary contact-cta"
            onClick={() => { onNavigate('contact'); setOpen(false) }}
          >
            Contact Me
          </button>
        </nav>

        <button className="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <style>{`
        .header {
          position: sticky; top: 0; z-index: 100; height: var(--header-h);
          background: rgba(11, 13, 18, 0.55);
          backdrop-filter: blur(18px) saturate(1.3);
          -webkit-backdrop-filter: blur(18px) saturate(1.3);
          border-bottom: 1px solid transparent;
          transition: background 0.25s, border-color 0.25s, box-shadow 0.25s;
        }
        .header.scrolled {
          background: rgba(11, 13, 18, 0.9);
          border-bottom-color: var(--border);
          box-shadow: 0 8px 30px rgba(0,0,0,0.35);
        }
        .inner { display: flex; align-items: center; justify-content: space-between; height: 100%; }
        .logo {
          display: inline-flex; align-items: center; gap: 0.55rem;
          font-size: 0.8rem; font-weight: 600; color: var(--text-secondary);
          padding: 0.45rem 0.85rem; border-radius: 999px;
          border: 1px solid var(--border); background: rgba(255,255,255,0.02);
        }
        .dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #34d399; box-shadow: 0 0 10px rgba(52, 211, 153, 0.7);
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(0.85); }
        }
        .nav { display: none; align-items: center; gap: 0.15rem; }
        .link {
          padding: 0.5rem 0.9rem; border-radius: 999px;
          font-size: 0.86rem; font-weight: 500; color: var(--text-secondary);
          transition: all 0.2s;
        }
        .link:hover, .link.active { color: var(--text); background: rgba(255,255,255,0.05); }
        .contact-cta { margin-left: 0.5rem; padding: 0.55rem 1.15rem; font-size: 0.82rem; }
        .menu { display: flex; padding: 0.4rem; color: var(--text); border-radius: 10px; }
        .menu:hover { background: rgba(255,255,255,0.05); }
        @media (min-width: 900px) {
          .nav { display: flex; }
          .menu { display: none; }
        }
        @media (max-width: 899px) {
          .nav.open {
            display: flex; flex-direction: column; align-items: stretch;
            position: absolute; top: var(--header-h); left: 0; right: 0;
            background: rgba(11, 13, 18, 0.97); backdrop-filter: blur(20px);
            border-bottom: 1px solid var(--border);
            padding: 0.9rem 1.25rem 1.25rem; gap: 0.25rem;
            box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          }
          .nav.open .link { text-align: left; padding: 0.85rem 1rem; }
          .nav.open .contact-cta { margin: 0.5rem 0 0; width: 100%; }
        }
      `}</style>
    </header>
  )
}
