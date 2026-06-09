import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';

const socials = [
  { icon: FiGithub, href: 'https://github.com/meet-ved001', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/meet-ved-3425a7205/', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:meet.ved@example.com', label: 'Email' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background orbs */}
      <div
        className="orb w-96 h-96 -top-20 -left-20"
        style={{ background: '#22d3ee' }}
      />
      <div
        className="orb w-72 h-72 bottom-1/3 -right-16"
        style={{ background: '#818cf8', animationDelay: '3s' }}
      />
      <div
        className="orb w-64 h-64 top-1/2 left-1/3"
        style={{ background: '#c084fc', animationDelay: '1.5s' }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-40"
        style={{ backgroundRepeat: 'repeat' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Status pill */}
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="section-tag">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
            Open to Data Analyst Roles · Ontario, Canada
          </span>
        </div>

        {/* Name */}
        {/* Avatar + Name */}
        <div className="flex flex-col items-center gap-5 mb-4">
          <div className="relative">
            <div
              className="w-28 h-28 rounded-full p-0.5"
              style={{ background: 'linear-gradient(135deg, #22d3ee, #818cf8)' }}
            >
              <img
                src="/avatar.jpg"
                alt="Meet Ved"
                className="w-full h-full rounded-full object-cover object-top"
              />
            </div>
            <span
              className="absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 bg-emerald-400"
              style={{ borderColor: 'var(--bg-primary)' }}
            />
          </div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-none"
            style={{ color: 'var(--text-primary)' }}
          >
            Meet{' '}
            <span className="gradient-text">Ved</span>
          </h1>
        </div>

        {/* Roles */}
        <p
          className="text-lg sm:text-xl font-medium mb-6 tracking-wide"
          style={{ color: 'var(--text-secondary)' }}
        >
          Data Analyst&nbsp;&nbsp;·&nbsp;&nbsp;Business Intelligence Analyst&nbsp;&nbsp;·&nbsp;&nbsp;Data Analytics Graduate
        </p>

        {/* Tagline */}
        <p
          className="text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          Transforming raw data into{' '}
          <span style={{ color: 'var(--accent)' }}>actionable business insights</span>{' '}
          through SQL, Python, Power BI, and data storytelling.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a href="#projects" className="accent-btn">
            View Projects
          </a>
          <a href="/resume.pdf" download="Meet_Ved_Data_Analyst_Resume.pdf" className="outline-btn">
            Download Resume ↓
          </a>
          <a href="#contact" className="outline-btn">
            Contact Me
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-5 mb-16">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-3 rounded-xl transition-all duration-200 hover:scale-110"
              style={{
                background: 'var(--accent-dim)',
                color: 'var(--accent)',
                border: '1px solid var(--border)',
              }}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-2 animate-bounce"
          style={{ color: 'var(--text-secondary)' }}
          aria-label="Scroll down"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <FiArrowDown size={16} />
        </a>
      </div>

      {/* KPI strip */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 mt-10 pb-10">
        <div
          className="glass-card p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {[
            { value: '42+', label: 'GitHub Repos' },
            { value: '6', label: 'Data Projects' },
            { value: '9yr', label: 'Data Analyzed' },
            { value: '4+', label: 'Core Tools' },
          ].map(stat => (
            <div key={stat.label}>
              <div
                className="text-3xl font-bold font-mono gradient-text"
              >
                {stat.value}
              </div>
              <div
                className="text-xs font-medium mt-1 uppercase tracking-wide"
                style={{ color: 'var(--text-secondary)' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
