import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend, FiLinkedin, FiGithub } from 'react-icons/fi'

/**
 * Formspree form ID (optional). Default: messages open mailto joeloluwasogo@gmail.com
 * To enable Formspree later: create a form at formspree.io and paste the ID here.
 */
const FORMSPREE_ID = ''

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    if (!FORMSPREE_ID) {
      const name = data.get('name')
      const email = data.get('email')
      const message = data.get('message')
      window.location.href = `mailto:joeloluwasogo@gmail.com?subject=Portfolio contact from ${name}&body=${encodeURIComponent(String(message))}%0A%0AFrom: ${email}`
      setStatus('ok')
      form.reset()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('ok')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Contact</span>
          <h2>Let&apos;s Work Together</h2>
          <p>
            Open to QA, troubleshooting, evaluation, research, and support roles.
            Send a message and I&apos;ll respond as soon as possible.
          </p>
        </div>

        <div className="grid">
          <form className="card form reveal" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} placeholder="How can I help?" required />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={status === 'sending'}
            >
              <FiSend size={15} />
              {status === 'sending'
                ? 'Sending…'
                : status === 'ok'
                  ? 'Message sent — thank you'
                  : 'Send Message'}
            </button>
            {status === 'error' && (
              <p className="msg err">Something went wrong. Please email me directly.</p>
            )}
            {status === 'ok' && FORMSPREE_ID && (
              <p className="msg ok">Thanks — I&apos;ll reply shortly.</p>
            )}
          </form>

          <div className="info">
            {[
              { href: 'mailto:joeloluwasogo@gmail.com', icon: <FiMail size={18} />, label: 'Email', value: 'joeloluwasogo@gmail.com' },
              { href: 'tel:+2348164651948', icon: <FiPhone size={18} />, label: 'Phone / WhatsApp', value: '08164651948' },
              { href: undefined, icon: <FiMapPin size={18} />, label: 'Location', value: 'Ilorin, Nigeria' },
              { href: 'https://www.linkedin.com/in/joel-oluwasogo-563257179/', icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'joel-oluwasogo' },
              { href: 'https://github.com/Joelsogo', icon: <FiGithub size={18} />, label: 'GitHub', value: 'github.com/Joelsogo' },
            ].map((item, i) => {
              const content = (
                <>
                  <span className="icon">{item.icon}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <span>{item.value}</span>
                  </div>
                </>
              )
              const cls = `card row reveal reveal-delay-${Math.min(i + 1, 4)}`
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={cls}
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className={cls}>{content}</div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        .grid { display: grid; gap: 1.35rem; }
        .form { padding: 1.75rem 1.6rem; }
        .field { margin-bottom: 1.15rem; }
        .field label {
          display: block; font-size: 0.76rem; font-weight: 600;
          color: var(--text-secondary); margin-bottom: 0.45rem; letter-spacing: 0.02em;
        }
        .field input, .field textarea {
          width: 100%; padding: 0.88rem 1.05rem;
          background: rgba(11, 13, 18, 0.65); border: 1px solid var(--border);
          border-radius: 12px; color: var(--text); font-family: inherit; font-size: 0.92rem;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .field input:focus, .field textarea:focus {
          outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft);
        }
        .msg { margin-top: 0.9rem; font-size: 0.85rem; text-align: center; }
        .msg.ok { color: var(--accent-2); }
        .msg.err { color: #f87171; }
        .info { display: grid; gap: 0.8rem; }
        .row {
          display: flex; align-items: center; gap: 1rem; padding: 1.05rem 1.2rem;
        }
        .row:hover { transform: translateX(3px); }
        .icon {
          width: 44px; height: 44px; border-radius: 12px;
          background: var(--accent-soft); color: var(--accent);
          display: grid; place-items: center; flex-shrink: 0;
          border: 1px solid rgba(124, 140, 255, 0.2);
        }
        .row strong { display: block; font-size: 0.86rem; margin-bottom: 0.12rem; letter-spacing: -0.01em; }
        .row span:last-child { color: var(--text-muted); font-size: 0.8rem; }
        @media (min-width: 768px) {
          .grid { grid-template-columns: 1.15fr 1fr; align-items: start; gap: 1.5rem; }
        }
      `}</style>
    </section>
  )
}
