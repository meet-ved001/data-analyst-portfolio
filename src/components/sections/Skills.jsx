import { useState } from 'react';
import { useInView } from '../../hooks';
import { skills } from '../../data/projects';

export default function Skills() {
  const [ref, inView] = useInView();
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section
      id="skills"
      ref={ref}
      className="py-28 px-6"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-tag mb-4">Skills</span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Technical{' '}
            <span className="gradient-text">Toolkit</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Built through graduate coursework, independent projects, and applied data work across the analytics stack.
          </p>
        </div>

        {/* Skill cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group, gi) => (
            <div
              key={group.category}
              className={`glass-card p-6 cursor-pointer transition-all duration-300 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${gi * 100}ms`,
                borderColor: activeCategory === group.category ? 'var(--accent)' : 'var(--border)',
              }}
              onMouseEnter={() => setActiveCategory(group.category)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.icon}</span>
                <h3
                  className="font-semibold text-sm"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {group.category}
                </h3>
              </div>

              <div className="space-y-4">
                {group.items.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span
                        className="text-xs font-medium"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {skill.name}
                      </span>
                      <span
                        className="text-xs font-mono"
                        style={{ color: 'var(--accent)' }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{
                          width: inView ? `${skill.level}%` : '0%',
                          transitionDelay: `${gi * 100 + 300}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech tags strip */}
        <div
          className={`mt-12 transition-all duration-700 delay-500 ${
            inView ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p
            className="text-xs font-mono uppercase tracking-widest text-center mb-5"
            style={{ color: 'var(--text-secondary)' }}
          >
            Also proficient in
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Git', 'GitHub', 'Jupyter Notebook', 'VS Code', 'R Studio',
              'Azure (Learning)', 'Flask', 'SQLite', 'Power Query', 'Excel VBA',
              'Plotly', 'BeautifulSoup', 'REST APIs', 'ETL Pipelines',
            ].map(tag => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{
                  background: 'var(--accent-dim)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
