import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-10 px-6 text-center"
      style={{
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
          meet<span style={{ color: 'var(--text-secondary)' }}>.ved</span>
          <span style={{ color: 'var(--accent)' }}>( )</span>
        </span>

        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          © {year} Meet Ved · Built with React & Tailwind · Hosted on Netlify
        </p>

        <div className="flex items-center gap-4">
          {[
            { icon: FiGithub, href: 'https://github.com/meet-ved001' },
            { icon: FiLinkedin, href: 'https://www.linkedin.com/in/meet-ved-3425a7205/' },
            { icon: FiMail, href: 'mailto:meet.ved@email.com' },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cyan-400"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
