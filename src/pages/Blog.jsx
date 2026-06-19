export default function Blog() {
  return (
    <div className="blog-container">
      <h1 className="blog-title">Blog</h1>
      <p className="blog-subtitle">Latest posts</p>

      <div className="blog-grid">
        <div className="blog-card">
          <img src="/blog.jpg" alt="blog" className="blog-img" />

          <h2 className="card-title">React Tips</h2>
          <p className="card-desc">Learn React faster with simple tricks.</p>

          <button className="read-btn">Read More</button>
        </div>
      </div>
    </div>
  );
}
