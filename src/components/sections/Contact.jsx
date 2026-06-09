import { useState } from 'react';
import { useInView } from '../../hooks';
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from 'react-icons/fi';

export default function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'sent' | 'error'

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('sending');

    // EmailJS integration — replace with your own service/template IDs
    // import emailjs from '@emailjs/browser';
    // await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY');

    // Simulated success for demo purposes
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 px-6"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-tag mb-4">Contact</span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Let's{' '}
            <span className="gradient-text">Connect</span>
          </h2>
          <p
            className="mt-4 text-base max-w-lg mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Open to Data Analyst, BI Analyst, Reporting Analyst, and Data Specialist opportunities across Canada.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div
            className={`space-y-6 transition-all duration-700 delay-100 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="glass-card p-6">
              <h3
                className="text-sm font-mono uppercase tracking-widest mb-5"
                style={{ color: 'var(--accent)' }}
              >
                Reach Out
              </h3>
              <div className="space-y-4">
                {[
                  { icon: FiMapPin, label: 'Location', value: 'Ontario, Canada' },
                  { icon: FiMail, label: 'Email', value: 'vedmeet7@gmail.com', href: 'mailto:vedmeet7@gmail.com' },
                  { icon: FiLinkedin, label: 'LinkedIn', value: 'meet-ved-3425a7205', href: 'https://www.linkedin.com/in/meet-ved-3425a7205/' },
                  { icon: FiGithub, label: 'GitHub', value: 'meet-ved001', href: 'https://github.com/meet-ved001' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div
                      className="p-2.5 rounded-xl"
                      style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
                    >
                      <Icon size={16} />
                    </div>
                    <div>
                      <div
                        className="text-xs uppercase tracking-wide font-mono"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium hover:text-cyan-400 transition-colors"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                          {value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div
              className="glass-card p-6"
              style={{ borderColor: 'rgba(52, 211, 153, 0.3)' }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                  Available for Opportunities
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Actively seeking full-time Data Analyst and Business Intelligence roles in Canada. 
                Available for interviews and can start within 2 weeks notice.
              </p>
            </div>
          </div>

          {/* Form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="glass-card p-6">
              {status === 'sent' ? (
                <div className="text-center py-10">
                  <div className="text-4xl mb-4">✅</div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Message Sent!</h3>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Thanks for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus(null)}
                    className="mt-4 text-xs"
                    style={{ color: 'var(--accent)' }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Jane Smith' },
                    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@company.com' },
                    { name: 'subject', label: 'Subject', type: 'text', placeholder: 'Data Analyst Role — Inquiry' },
                  ].map(field => (
                    <div key={field.name}>
                      <label
                        className="block text-xs font-medium mb-1.5 uppercase tracking-wide font-mono"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                        style={{
                          background: 'var(--accent-dim)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-primary)',
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border)'}
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      className="block text-xs font-medium mb-1.5 uppercase tracking-wide font-mono"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell me about the role or project..."
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                      style={{
                        background: 'var(--accent-dim)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-primary)',
                      }}
                      onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full accent-btn flex items-center justify-center gap-2"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <FiSend size={14} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
