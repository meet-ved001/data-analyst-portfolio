import { useState, useEffect } from 'react';
import { useTheme, useScrollProgress } from '../../hooks';
import { HiSun, HiMoon, HiMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Blog', href: '#blog' },  
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { isDark, toggle } = useTheme();
  const progress = useScrollProgress();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <div
        id="scroll-progress"
        style={{ width: `${progress}%` }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-card rounded-none border-x-0 border-t-0 py-3'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="font-mono font-semibold text-lg tracking-tight"
            style={{ color: 'var(--accent)' }}
          >
            meet<span style={{ color: 'var(--text-primary)' }}>.ved</span>
            <span style={{ color: 'var(--accent)' }}>( )</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200 hover:text-cyan-400"
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="p-2 rounded-lg transition-all hover:scale-105"
              style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
              aria-label="Toggle theme"
            >
              {isDark ? <HiSun size={18} /> : <HiMoon size={18} />}
            </button>

            <a href="/resume.pdf" download="Meet_Ved_Data_Analyst_Resume.pdf">
              Resume ↓
            </a>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-lg"
              style={{ color: 'var(--text-primary)' }}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden glass-card mt-2 mx-4 rounded-2xl p-4">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 px-2 text-sm font-medium border-b"
                style={{
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border)',
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              className="block mt-3 accent-btn text-center text-xs"
            >
              Download Resume
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
