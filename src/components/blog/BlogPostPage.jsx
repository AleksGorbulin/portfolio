import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import BlogPost from "./BlogPost.jsx";
import Nav from "./../navigation/Nav";

export default function BlogPostPage() {
  const { slug } = useParams();
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    fetch(`/posts/${slug}/meta.json`)
      .then((res) => res.json())
      .then(setMeta)
      .catch((err) =>
        console.error("Error loading blog meta:", err)
      );
  }, [slug]);

  const coverSrc =
    meta?.cover?.startsWith("http")
      ? meta.cover
      : meta?.cover
      ? `/posts/${slug}/${meta.cover}`
      : null;

  return (
    <div>
      {/* ✅ Top site navigation */}
      <Nav forceLight />

      {/* ✅ Blog banner */}
      <header className="blogPage-header"
      >
        <h1 className="header-h1" >
          My Tech Blog
        </h1>
        <p>
          Insights from my projects, learning journey, and tech experiments
        </p>
      </header>

      {/* ✅ Blog post content */}
      <div
        style={{
          padding: "40px 20px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* ✅ Cover image */}
        {coverSrc && (
          <img
            src={coverSrc}
            alt={meta?.title || "Blog cover"}
            style={{
              width: "100%",
              maxHeight: "420px",
              objectFit: "cover",
              borderRadius: "16px",
              marginBottom: "30px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
            }}
            loading="lazy"
          />
        )}

        

        {/* ✅ Blog post body */}
        <BlogPost slug={slug} />

        {/* ✅ Back to portfolio */}
        <div  style={{ marginTop: "50px", textAlign: "center" }}>
          <Link
            to="/"
            className="back-button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            ← Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}

