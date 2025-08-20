import React, { useMemo, useState, useEffect } from "react";
import { posts as postsData } from "./data/posts.js";

export default function App() {
  // UI state
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [dark, setDark] = useState(false); // 🌙 dark mode toggle

  const POSTS_PER_PAGE = 6;

  // Filtering
  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return postsData.filter((p) => {
      const byCategory = category === "All" || p.category === category;
      const byTitle = q === "" || p.title.toLowerCase().includes(q);
      return byCategory && byTitle;
    });
  }, [category, search]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(start, start + POSTS_PER_PAGE);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(1);
  }, [currentPage, totalPages]);

  // Reset filters
  const clearFilters = () => {
    setCategory("All");
    setSearch("");
    setCurrentPage(1);
  };

  return (
    <div className={`container ${dark ? "dark" : ""}`}>
      {/* Header */}
      <header className="header">
        <h1 className="title">My Personal Blog</h1>
        <p className="subtitle">Thoughts on Tech, Travel, and Food</p>
        <button className="dark-toggle" onClick={() => setDark(!dark)}>
          {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      {/* Controls */}
      <div className="controls">
        <div className="category-bar">
          {["All", "Tech", "Travel", "Food"].map((c) => (
            <button
              key={c}
              className={`chip ${category === c ? "active" : ""}`}
              onClick={() => {
                setCategory(c);
                setCurrentPage(1);
              }}
            >
              {c}
            </button>
          ))}
          <button className="chip clear" onClick={clearFilters}>🧹 Clear</button>
        </div>

        <input
          className="search"
          type="text"
          placeholder="Search by title…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Posts Grid */}
      {currentPosts.length > 0 ? (
        <div className="grid">
          {currentPosts.map((post) => (
            <article key={post.id} className="card">
              <img className="card-image" src={post.image} alt={post.title} />
              <div className="card-body">
                <h2 className="card-title">{post.title}</h2>
                <p className="card-meta">{formatDate(post.date)} • {post.category}</p>
                <p className="card-desc">{post.description}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty">No posts found.</p>
      )}

      {/* Pagination */}
      {filteredPosts.length > POSTS_PER_PAGE && (
        <nav className="pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              className={`page-btn ${currentPage === n ? "active" : ""}`}
              onClick={() => setCurrentPage(n)}
            >
              {n}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}
