import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Semua tulisan Gebe tentang teknologi, personal, dan audio.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div style={{ maxWidth: "768px", margin: "0 auto", padding: "3rem 1rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "1.875rem",
            fontWeight: 800,
            color: "#f1f5f9",
            marginBottom: "0.5rem",
          }}
        >
          Blog
        </h1>
        <p style={{ color: "#94a3b8" }}>
          {posts.length} tulisan · teknologi, personal, audio
        </p>
      </div>

      {posts.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 1rem",
            color: "#475569",
          }}
        >
          <p style={{ fontSize: "3rem", marginBottom: "1rem" }}>✍️</p>
          <p>Belum ada post nih.</p>
        </div>
      )}
    </div>
  );
}
