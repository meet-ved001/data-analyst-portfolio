import { useInView, useGitHub } from '../../hooks';
import { FiGithub, FiStar, FiGitBranch, FiCode, FiExternalLink } from 'react-icons/fi';

const LANG_COLORS = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  Java: '#b07219',
  SQL: '#e38c00',
  R: '#198CE7',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Jupyter: '#DA5B0B',
};

export default function GitHub() {
  const [ref, inView] = useInView();
  const { data, loading } = useGitHub('meet-ved001');

  const repos = data?.repos?.slice(0, 6) || [];
  const user = data?.user;

  return (
    <section
      id="github"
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
          <span className="section-tag mb-4">GitHub</span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Code in the{' '}
            <span className="gradient-text">Open</span>
          </h2>
        </div>

        {/* Stats row */}
        {user && (
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 transition-all duration-700 delay-100 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {[
              { label: 'Public Repos', value: user.public_repos || 42 },
              { label: 'Followers', value: user.followers || 11 },
              { label: 'Following', value: user.following || 23 },
              { label: 'GitHub Stars', value: repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0) || 7 },
            ].map(stat => (
              <div key={stat.label} className="glass-card p-5 text-center">
                <div className="text-3xl font-bold font-mono gradient-text">{stat.value}</div>
                <div className="text-xs font-medium mt-1 uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="text-center py-12" style={{ color: 'var(--text-secondary)' }}>
            <div className="inline-block w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-sm">Fetching GitHub data…</p>
          </div>
        )}

        {/* Repo cards */}
        {!loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {(repos.length > 0 ? repos : FALLBACK_REPOS).map((repo, i) => (
              <a
                key={repo.id || repo.name}
                href={repo.html_url || 'https://github.com/meet-ved001'}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card p-5 block hover:-translate-y-1 transition-all duration-300 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 80 + 200}ms` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <FiCode size={14} style={{ color: 'var(--accent)' }} />
                    <span className="text-sm font-semibold truncate max-w-[160px]" style={{ color: 'var(--text-primary)' }}>
                      {repo.name}
                    </span>
                  </div>
                  <FiExternalLink size={12} style={{ color: 'var(--text-secondary)' }} />
                </div>

                <p className="text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {repo.description || 'No description available.'}
                </p>

                <div className="flex items-center gap-4">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: LANG_COLORS[repo.language] || '#888' }}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <FiStar size={11} />
                    {repo.stargazers_count || 0}
                  </span>
                  <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <FiGitBranch size={11} />
                    {repo.forks_count || 0}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* GitHub CTA */}
        <div className="text-center">
          <a
            href="https://github.com/meet-ved001"
            target="_blank"
            rel="noopener noreferrer"
            className="accent-btn inline-flex items-center gap-2"
          >
            <FiGithub size={16} />
            View All Repositories
          </a>
        </div>
      </div>
    </section>
  );
}

// Fallback repos if API is rate-limited
const FALLBACK_REPOS = [
  { id: 1, name: 'meet-ved001', description: 'Profile README — background, tech stack, and what I\'m building.', language: 'Markdown', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/meet-ved001/meet-ved001' },
  { id: 2, name: 'Mortgage-Calculator', description: 'Loan calculator built with Java — computes monthly payments, interest, and amortization schedule.', language: 'Java', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/meet-ved001/Mortgage-Calculator' },
  { id: 3, name: 'Banana-Speak', description: 'Fun text converter that translates English into Minion language — built with vanilla JavaScript.', language: 'JavaScript', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/meet-ved001/Banana-Speak' },
  { id: 4, name: 'assignment1-quiz', description: 'Interactive quiz app — 15 exercises demonstrating core JS logic and DOM manipulation.', language: 'JavaScript', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/meet-ved001' },
  { id: 5, name: 'assignment2-Fandom-Quiz', description: 'Fandom quiz with dynamic scoring — general knowledge trivia built in JavaScript.', language: 'JavaScript', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/meet-ved001/assignment2-Fandom-Quiz' },
  { id: 6, name: 'data-analytics-projects', description: 'Collection of Python/SQL/Power BI analytics projects built during M.Sc. Big Data Analytics program.', language: 'Python', stargazers_count: 1, forks_count: 0, html_url: 'https://github.com/meet-ved001' },
];
