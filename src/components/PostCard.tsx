"use client";

import Link from "next/link";
import { type Post, categoryMeta } from "@/lib/types";

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const meta = categoryMeta[post.category];
  const colorMap: Record<string, string> = {
    indigo: "#818cf8",
    purple: "#c084fc",
    pink: "#f472b6",
  };
  const catColor = colorMap[meta.color] ?? "#818cf8";

  const dateFormatted = new Date(post.date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      href={`/blog/${post.slug}`}
      style={{ textDecoration: "none", display: "block" }}
    >
      <article
        style={{
          background: "#1e293b",
          border: "1px solid #334155",
          borderRadius: featured ? "16px" : "12px",
          padding: featured ? "1.75rem" : "1.25rem",
          transition: "all 0.2s ease",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "#6366f1";
          (e.currentTarget as HTMLElement).style.transform =
            "translateY(-2px)";
          (e.currentTarget as HTMLElement).style.boxShadow =
            "0 8px 25px -8px rgba(99,102,241,0.3)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "#334155";
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLElement).style.boxShadow = "none";
        }}
      >
        {/* Category Badge */}
        <div style={{ marginBottom: "0.75rem" }}>
          <span
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              color: catColor,
              background: `${catColor}20`,
              padding: "3px 10px",
              borderRadius: "999px",
              border: `1px solid ${catColor}40`,
            }}
          >
            {meta.emoji} {meta.label}
          </span>
        </div>

        {/* Title */}
        <h2
          style={{
            fontSize: featured ? "1.3rem" : "1.05rem",
            fontWeight: 700,
            color: "#f1f5f9",
            marginBottom: "0.5rem",
            lineHeight: 1.4,
          }}
        >
          {post.title}
        </h2>

        {/* Excerpt */}
        <p
          style={{
            color: "#94a3b8",
            fontSize: "0.875rem",
            lineHeight: 1.7,
            marginBottom: "1rem",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {post.excerpt}
        </p>

        {/* Meta */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            fontSize: "0.75rem",
            color: "#64748b",
          }}
        >
          <span>{dateFormatted}</span>
          <span>·</span>
          <span>{post.readingTime}</span>
          {post.tags && post.tags.length > 0 && (
            <>
              <span>·</span>
              <span>{post.tags.slice(0, 2).join(", ")}</span>
            </>
          )}
        </div>
      </article>
    </Link>
  );
}
