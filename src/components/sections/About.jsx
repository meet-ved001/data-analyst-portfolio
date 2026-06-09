import { useInView } from '../../hooks';
import { timeline, certifications } from '../../data/projects';

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 px-6"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-tag mb-4">About Me</span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Turning Questions into{' '}
            <span className="gradient-text">Answers</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div
            className={`transition-all duration-700 delay-200 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="glass-card p-8 space-y-5">
              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                I'm a{' '}
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                  Data Analytics graduate from Trent University
                </span>{' '}
                with a Master's in Applied Modelling — Big Data Analytics. My work lives at the intersection of technical analysis and business communication: I build things that not only surface the right numbers, but explain what they mean and why they matter.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                I work across the full analytics stack — from writing advanced SQL and building Python pipelines to designing Power BI dashboards that executives actually use. My goal is always the same: compress complexity into clarity.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Currently based in{' '}
                <span style={{ color: 'var(--accent)' }}>Ontario, Canada</span> and actively seeking Data Analyst, Business Intelligence Analyst, and Reporting Analyst roles.
              </p>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                {[
                  { label: 'Location', value: 'Ontario, Canada' },
                  { label: 'Degree', value: "Master's Analytics" },
                  { label: 'University', value: 'Trent University' },
                  { label: 'Status', value: 'Open to Work ✅' },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="p-3 rounded-xl"
                    style={{ background: 'var(--accent-dim)', border: '1px solid var(--border)' }}
                  >
                    <div
                      className="text-xs font-mono uppercase tracking-wide"
                      style={{ color: 'var(--accent)' }}
                    >
                      {label}
                    </div>
                    <div
                      className="text-sm font-medium mt-1"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-6">
              <h3
                className="text-sm font-mono uppercase tracking-widest mb-4"
                style={{ color: 'var(--accent)' }}
              >
                Certifications
              </h3>
              <div className="space-y-3">
                {certifications.map(cert => (
                  <div
                    key={cert.name}
                    className="flex items-center gap-3 glass-card px-4 py-3"
                  >
                    <span className="text-lg">{cert.icon}</span>
                    <div>
                      <div
                        className="text-sm font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {cert.name}
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {cert.issuer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div
            className={`transition-all duration-700 delay-300 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <h3
              className="text-sm font-mono uppercase tracking-widest mb-6"
              style={{ color: 'var(--accent)' }}
            >
              Education &amp; Experience Timeline
            </h3>
            <div className="relative pl-6">
              {/* Vertical line */}
              <div
                className="absolute left-0 top-2 bottom-2 w-px"
                style={{ background: 'var(--border)' }}
              />

              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <div key={i} className="relative">
                    {/* Dot */}
                    <div
                      className="absolute -left-6 top-1 w-3 h-3 rounded-full border-2"
                      style={{
                        background: item.type === 'education' ? '#22d3ee' : '#818cf8',
                        borderColor: 'var(--bg-secondary)',
                        marginLeft: '-5px',
                      }}
                    />

                    <div className="glass-card p-5">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <span
                          className="text-xs font-mono px-2 py-1 rounded"
                          style={{
                            background: item.type === 'education' ? 'rgba(34,211,238,0.1)' : 'rgba(129,140,248,0.1)',
                            color: item.type === 'education' ? '#22d3ee' : '#818cf8',
                          }}
                        >
                          {item.year}
                        </span>
                        <span
                          className="text-xs uppercase tracking-wide font-mono"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {item.type}
                        </span>
                      </div>
                      <h4
                        className="font-semibold text-sm mb-1"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.title}
                      </h4>
                      <p
                        className="text-xs font-medium mb-2"
                        style={{ color: 'var(--accent)' }}
                      >
                        {item.org}
                      </p>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
