import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Blog.css";

export default function BlogList() {
  const [posts, setPosts] = useState([]);

useEffect(() => {
  fetch("/posts/index.json")
    .then((res) => res.json())
    .then((slugs) => {
      Promise.all(
        slugs.map((slug) =>
          fetch(`/posts/${slug}/meta.json`)
            .then((res) => res.json())
            .then((meta) => ({ slug, ...meta }))
        )
      ).then(setPosts);
    })
    .catch((err) => console.error("Error loading post index:", err));
}, []);




  return (
    <div className="blog-list">
      {posts.map((post) => (
        <Link
          key={post.slug}
          to={`/blog/${post.slug}`}
          className="blog-card"
          target="_blank" // ✅ opens in a new tab
          rel="noopener noreferrer"
        >
          {/* <img
            src={`/posts/${post.slug}/${post.cover}`}
            alt={post.title}
            width="100%"
          /> */}
          <img src={
            post.cover.startsWith("http")
              ? post.cover
              : `/posts/${post.slug}/${post.cover}`
          }
          alt={post.title}
          width="100%"
        />
          <h2>{post.title}</h2>
          <p>{post.summary}</p>
          <small>{post.date}</small>
        </Link>
      ))}
    </div>
  );
}
