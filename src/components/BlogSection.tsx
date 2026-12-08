const posts = [
  {
    number: '01',
    date: '18 November 2025',
    dateTime: '2025-11-18',
    category: 'ENGINEERING',
    title: 'What debugging taught me about building calmly',
    excerpt:
      'Reliable fixes start with reproducible evidence: define the problem, narrow the surface area, and change only what the observation supports.',
    readTime: '4 min read',
  },
  {
    number: '02',
    date: '02 October 2025',
    dateTime: '2025-10-02',
    category: 'DATA',
    title: 'Writing SQL reports that answer the actual question',
    excerpt:
      'Good reporting is less about a clever query and more about understanding the business context, edge cases, and meaning behind the fields.',
    readTime: '5 min read',
  },
  {
    number: '03',
    date: '14 August 2025',
    dateTime: '2025-08-14',
    category: 'GROWTH',
    title: 'How small projects became my fastest teachers',
    excerpt:
      'A focused project creates room to practice architecture, API design, error handling, and the uncomfortable work of finishing.',
    readTime: '3 min read',
  },
];

function BlogSection() {
  return (
    <section className="section blog-section" id="blog" aria-labelledby="blog-title">
      <div className="section-heading blog-heading" data-reveal>
        <div>
          <p className="eyebrow">NOTES FROM THE WORKBENCH <span className="eyebrow-rule" /></p>
          <h2 id="blog-title">Ideas worth<br /><em>documenting.</em></h2>
        </div>
        <p className="section-intro">
          Short reflections on software, debugging, learning, and the decisions behind useful applications.
        </p>
      </div>
      <div className="blog-grid">
        {posts.map((post) => (
          <article className="blog-card" id={`blog-post-${post.number}`} key={post.number} data-reveal>
            <div className="blog-card__meta">
              <span>{post.number} / 03</span>
              <span>{post.readTime}</span>
            </div>
            <p className="blog-category">{post.category}</p>
            <h3>{post.title}</h3>
            <p className="blog-excerpt">{post.excerpt}</p>
            <time dateTime={post.dateTime}>{post.date}</time>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BlogSection;
