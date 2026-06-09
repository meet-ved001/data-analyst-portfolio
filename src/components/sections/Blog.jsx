import { useState } from 'react';
import { useInView } from '../../hooks';
import { blogs, BLOG_TAGS } from '../../data/blogs';
import { FiArrowUpRight, FiClock, FiCalendar } from 'react-icons/fi';

export default function Blog() {
  const [ref, inView] = useInView();
  const [activeTag, setActiveTag] = useState('All');

  const filtered = blogs.filter(function(b) {
    return activeTag === 'All' || b.tag === activeTag;
  });

  const getCardClass = function(i) {
    var base = 'glass-card p-6 group flex flex-col justify-between transition-all duration-300 ';
    var anim = inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8';
    return base + anim;
  };

  return (
    <section
      id="blog"
      ref={ref}
      className="py-28 px-6"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto">

        <div className={inView ? 'text-center mb-12 opacity-100 translate-y-0 transition-all duration-700' : 'text-center mb-12 opacity-0 translate-y-8 transition-all duration-700'}>
          <span className="section-tag mb-4">Blog</span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Writing About{' '}
            <span className="gradient-text">Data</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Practical guides on SQL, Python, Power BI, and cloud analytics — written for analysts, by an analyst.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {BLOG_TAGS.map(function(tag) {
            return (
              <button
                key={tag}
                onClick={function() { setActiveTag(tag); }}
                className="px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200"
                style={{
                  background: activeTag === tag ? 'linear-gradient(135deg, #22d3ee, #0891b2)' : 'var(--accent-dim)',
                  color: activeTag === tag ? '#0a0f1e' : 'var(--text-secondary)',
                  border: activeTag === tag ? '1px solid transparent' : '1px solid var(--border)',
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {filtered.map(function(post, i) {
            return (
              <a
                key={post.url}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className={getCardClass(i)}
                style={{ transitionDelay: String(i * 80) + 'ms' }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{post.emoji}</span>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{
                        background: 'var(--accent-dim)',
                        color: 'var(--accent)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {post.tag}
                    </span>
                  </div>

                  <h3
                    className="font-bold text-sm leading-snug mb-3 group-hover:text-cyan-400 transition-colors"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {post.title}
                  </h3>

                  <p
                    className="text-xs leading-relaxed line-clamp-3"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {post.summary}
                  </p>
                </div>

                <div
                  className="flex items-center justify-between mt-5 pt-4"
                  style={{ borderTop: '1px solid var(--border)' }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex items-center gap-1 text-xs"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <FiCalendar size={11} />
                      {post.date}
                    </span>
                    <span
                      className="flex items-center gap-1 text-xs"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <FiClock size={11} />
                      {post.readTime}
                    </span>
                  </div>
                  <FiArrowUpRight
                    size={14}
                    className="group-hover:text-cyan-400 transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                  />
                </div>
              </a>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href="https://hashnode.com/@mitzi"
            target="_blank"
            rel="noopener noreferrer"
            className="accent-btn inline-flex items-center gap-2"
          >
            View All Posts on Hashnode
            <FiArrowUpRight size={14} />
          </a>
        </div>

      </div>
    </section>
  );
}
