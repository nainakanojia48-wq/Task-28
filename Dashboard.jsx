import { useState } from "react";

function Dashboard() {

  const [expanded, setExpanded] = useState(false);

  return (
    <div className="blog-container">

      {/* Left Sidebar */}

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


      {/* Right Side Blog */}

      <main className="blog-content">

        <article className="blog-card">

          {/* Blog Image */}

          {expanded && (
            <img
              className="blog-image"
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200"
              alt="Blog workspace"
            />
          )}

          <div className="blog-info">

            <h2>TITLE HEADING</h2>

            <p className="blog-date">
              Title description, April 7, 2014
            </p>

            <p className="blog-text">
              Mauris neque quam, fermentum ut nisl vitae,
              convallis maximus nisl. Sed mattis nunc id
              lorem euismod placerat. Vivamus porttitor
              magna enim, ac accumsan tortor cursus at.
            </p>

            {expanded && (
              <p className="extra-content">
                Blogging is a wonderful way to share your
                knowledge, experiences and creativity.
                Every story has something meaningful to
                teach. Keep exploring new ideas and
                expressing your thoughts through writing.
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

    </div>
  );
}

export default Dashboard;
