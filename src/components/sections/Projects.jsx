import { useState } from 'react';
import { useInView } from '../../hooks';
import { projects } from '../../data/projects';
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi';

const FILTERS = ['All', 'Python', 'SQL', 'Power BI', 'Machine Learning', 'Visualization'];

export default function Projects() {
  const [ref, inView] = useInView(0.05);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = projects.filter(
    p => activeFilter === 'All' || p.category.includes(activeFilter)
  );

  return (
    <section
      id="projects"
      ref={ref}
      className="py-28 px-6"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-tag mb-4">Projects</span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Work That{' '}
            <span className="gradient-text">Ships Insights</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Each project starts with a business problem and ends with a recommendation. Click any card to read the full case study.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200"
              style={{
                background: activeFilter === f ? 'linear-gradient(135deg, #22d3ee, #0891b2)' : 'var(--accent-dim)',
                color: activeFilter === f ? '#0a0f1e' : 'var(--text-secondary)',
                border: `1px solid ${activeFilter === f ? 'transparent' : 'var(--border)'}`,
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className={`glass-card overflow-hidden cursor-pointer group transition-all duration-500 hover:-translate-y-1 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() => setSelected(project)}
            >
              {/* Card header */}
              <div
                className={`h-28 flex items-center justify-center relative overflow-hidden bg-gradient-to-br ${project.color}`}
              >
                <span className="text-5xl z-10">{project.emoji}</span>
                {project.featured && (
                  <span
                    className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full"
                    style={{ background: 'rgba(0,0,0,0.4)', color: '#f8fafc' }}
                  >
                    Featured
                  </span>
                )}
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: 'var(--accent-dim)',
                        color: 'var(--accent)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3
                  className="font-bold text-base mb-1 group-hover:text-cyan-400 transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-xs mb-3"
                  style={{ color: 'var(--accent)', opacity: 0.8 }}
                >
                  {project.subtitle}
                </p>
                <p
                  className="text-xs leading-relaxed line-clamp-3"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.description}
                </p>

                <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                  <span
                    className="text-xs font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    View Case Study →
                  </span>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="p-1.5 rounded-lg transition-colors hover:text-cyan-400"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <FiGithub size={14} />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="p-1.5 rounded-lg transition-colors hover:text-cyan-400"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <FiExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(10,15,30,0.85)', backdropFilter: 'blur(8px)' }}
          onClick={() => setSelected(null)}
        >
          <div
            className="glass-card max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className={`p-6 bg-gradient-to-br ${selected.color} relative`}>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-full"
                style={{ background: 'rgba(0,0,0,0.4)', color: '#fff' }}
                aria-label="Close"
              >
                <FiX size={16} />
              </button>
              <span className="text-4xl">{selected.emoji}</span>
              <h2 className="text-xl font-bold text-white mt-2">{selected.title}</h2>
              <p className="text-white/70 text-sm">{selected.subtitle}</p>
            </div>

            <div className="p-6 space-y-6">
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {selected.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Business Problem */}
              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  Business Problem
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {selected.problem}
                </p>
              </section>

              {/* Dataset */}
              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  Dataset
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {selected.dataset}
                </p>
              </section>

              {/* Methodology */}
              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  Methodology
                </h3>
                <ol className="space-y-1.5">
                  {selected.methodology.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <span className="font-mono text-xs mt-0.5 shrink-0" style={{ color: 'var(--accent)' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </section>

              {/* Key Insights */}
              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  Key Insights
                </h3>
                <ul className="space-y-2">
                  {selected.insights.map((insight, i) => (
                    <li key={i} className="flex gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <span style={{ color: '#22d3ee' }}>▸</span>
                      {insight}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Recommendations */}
              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  Recommendations
                </h3>
                <ul className="space-y-2">
                  {selected.recommendations.map((rec, i) => (
                    <li key={i} className="flex gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <span style={{ color: '#818cf8' }}>→</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Links */}
              <div className="flex gap-3 pt-2">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-btn flex items-center gap-2 text-xs"
                >
                  <FiGithub size={14} /> View on GitHub
                </a>
                {selected.demo && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="outline-btn flex items-center gap-2 text-xs"
                  >
                    <FiExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
