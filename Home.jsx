import { useState } from "react";

function Home() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="blog-container">

      {/* Left Side - Blog Post */}

      <main className="blog-content">

        <article className="blog-card">

          <img
            className="blog-image"
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200"
            alt="Blog"
          />

          <div className="blog-info">

            <h2> BLOG POST</h2>

            <p className="blog-date">
              Title description, December 27, 2026
            </p>

            <p className="blog-text">
              Welcome to my blog! Here I share my thoughts,
              experiences and interesting ideas. Blogging
              is a wonderful way to express creativity and
              connect with people.
            </p>

            {expanded && (
              <p className="extra-content">
                Every day brings new opportunities to learn
                something different. Through this blog,
                I want to share useful information,
                experiences and stories with everyone.
              </p>
            )}

            <div className="blog-bottom">

              <button
                className="read-more"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "SHOW LESS" : "READ MORE »"}
              </button>

              <span className="comments">
                Comments <b>0</b>
              </span>

            </div>

          </div>

        </article>

      </main>


      {/* Right Side - Sidebar */}

      <aside className="sidebar">

        {/* Writer Introduction */}

        <div className="writer-card">

          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
            alt="Writer"
          />

          <div className="writer-info">

            <h3>My Name</h3>

            <p>
              Hi, I'm a passionate writer who loves sharing
              thoughts, experiences and creative ideas.
              Welcome to my blog!
            </p>

          </div>

        </div>

        <hr />

        {/* Popular Posts */}

        <div className="popular-posts">

          <h3>Popular Posts</h3>

          <div className="popular-item">
            <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100" alt="Post" />
            <div>
              <h4>Lorem</h4>
              <p>Sed mattis nunc</p>
            </div>
          </div>

          <div className="popular-item">
            <img src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=100" alt="Post" />
            <div>
              <h4>Ipsum</h4>
              <p>Praes tinci sed</p>
            </div>
          </div>

          <div className="popular-item">
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=100" alt="Post" />
            <div>
              <h4>Dorum</h4>
              <p>Ultricies congue</p>
            </div>
          </div>

        </div>

        <hr />

        {/* Tags */}

        <div className="tags">

          <h3>Tags</h3>

          <div className="tag-list">
            <span>Travel</span>
            <span>Fashion</span>
            <span>Ideas</span>
            <span>Technology</span>
            <span>Nature</span>
            <span>Music</span>
            <span>Life</span>
            <span>News</span>
            <span>Sports</span>
          </div>

        </div>

      </aside>

    </div>
  );
}

export default Home;
