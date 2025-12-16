import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import "./Blog.css";

export default function BlogPost({ slug }) {
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!slug) return;
    fetch(`/posts/${slug}/post.md`)
      .then((res) => res.text())
      .then(setContent)
      .catch((err) => console.error("Error loading post:", err));
  }, [slug]);

  return (
    <div className="blog-post">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
