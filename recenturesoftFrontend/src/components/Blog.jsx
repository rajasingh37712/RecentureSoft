const blogs = [
  {
    img: 'https://www.recenturesoft.com/uploads/blog_posts/28d8eb12733fd344b324360d9ba119b2.webp',
    date: '02 June 2026',
    comments: 5,
    title: 'Master Claude AI Like a Pro...',
    excerpt: '',
  },
  {
    img: 'https://www.recenturesoft.com/uploads/blog_posts/6e4c1c61d2dcf6c41e674212abd53ad7.webp',
    date: '30 May 2026',
    comments: 5,
    title: 'Recenturesoft vs Other Digital...',
    excerpt: 'Every agency appears competent i...',
  },
  {
    img: 'https://www.recenturesoft.com/uploads/blog_posts/c9c77e32f4f074f6d2d1cba94cc1dbef.webp',
    date: '03 April 2026',
    comments: 5,
    title: 'Recenturesoft vs Freelance: Wh...',
    excerpt: 'Recenturesoft vs Freelance: Whic...',
  },
]

const Blog = () => (
  <section className="blog-section" id="blog">
    <div className="container">
      <div className="text-center mb-5">
        <h2 className="section-title">Latest Blog</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: 500, fontSize: 15 }}>
          Agile minds pouring in some informative, read-worthy content for you!
        </p>
      </div>

      <div className="row g-4">
        {blogs.map(blog => (
          <div className="col-md-4" key={blog.title}>
            <div className="blog-card">
              <div className="blog-img-wrap">
                <img src={blog.img} alt={blog.title} className="blog-img" />
              </div>
              <div className="blog-body">
                <div className="blog-meta">
                  <span><i className="bi bi-calendar3" /> {blog.date}</span>
                  <span><i className="bi bi-chat-dots" /> Comments ({String(blog.comments).padStart(2, '0')})</span>
                </div>
                <h5>{blog.title}</h5>
                {blog.excerpt && (
                  <p className="text-muted" style={{ fontSize: 13.5, lineHeight: 1.7 }}>
                    {blog.excerpt}
                  </p>
                )}
                <a href="#" className="read-more">
                  read more
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Blog
