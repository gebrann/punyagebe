import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categoryMeta } from "@/lib/types";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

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

  // Convert markdown to HTML (simple, no external deps)
  const htmlContent = markdownToHtml(post.content);

  return (
    <div style={{ maxWidth: "768px", margin: "0 auto", padding: "3rem 1rem" }}>
      {/* Back */}
      <Link
        href="/blog"
        style={{
          color: "#64748b",
          fontSize: "0.875rem",
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "2rem",
        }}
      >
        ← Kembali ke Blog
      </Link>

      {/* Header */}
      <header style={{ marginBottom: "2.5rem" }}>
        <div style={{ marginBottom: "1rem" }}>
          <Link
            href={`/kategori/${post.category}`}
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              color: catColor,
              background: `${catColor}20`,
              padding: "4px 12px",
              borderRadius: "999px",
              border: `1px solid ${catColor}40`,
              textDecoration: "none",
            }}
          >
            {meta.emoji} {meta.label}
          </Link>
        </div>

        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 800,
            color: "#f1f5f9",
            lineHeight: 1.3,
            marginBottom: "1rem",
            letterSpacing: "-0.02em",
          }}
        >
          {post.title}
        </h1>

        <div
          style={{
            display: "flex",
            gap: "12px",
            fontSize: "0.875rem",
            color: "#64748b",
            flexWrap: "wrap",
          }}
        >
          <span>📅 {dateFormatted}</span>
          <span>·</span>
          <span>⏱️ {post.readingTime}</span>
          {post.tags && post.tags.length > 0 && (
            <>
              <span>·</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: "#1e293b",
                    border: "1px solid #334155",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    fontSize: "0.75rem",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </>
          )}
        </div>
      </header>

      {/* Divider */}
      <hr style={{ borderColor: "#1e293b", marginBottom: "2.5rem" }} />

      {/* Content */}
      <article
        className="prose"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />

      {/* Footer nav */}
      <div
        style={{
          marginTop: "4rem",
          paddingTop: "2rem",
          borderTop: "1px solid #1e293b",
          textAlign: "center",
        }}
      >
        <Link
          href="/blog"
          style={{
            color: "#818cf8",
            textDecoration: "none",
            fontSize: "0.9rem",
          }}
        >
          ← Lihat semua post
        </Link>
      </div>
    </div>
  );
}

// Simple Markdown → HTML converter (no external deps needed)
function markdownToHtml(md: string): string {
  let html = md
    // Headers
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    // Bold & italic
    .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    // Inline code
    .replace(/`(.+?)`/g, "<code>$1</code>")
    // Links
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    // Images
    .replace(/!\[(.+?)\]\((.+?)\)/g, '<img src="$2" alt="$1" />')
    // Blockquotes
    .replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>")
    // Unordered lists
    .replace(/^\- (.+)$/gm, "<li>$1</li>")
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
    // HR
    .replace(/^---$/gm, "<hr />")
    // Paragraphs (lines not starting with HTML tags)
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("<")) return trimmed;
      // Wrap <li> items in <ul>
      if (trimmed.includes("<li>")) {
        return `<ul>${trimmed}</ul>`;
      }
      return `<p>${trimmed.replace(/\n/g, "<br />")}</p>`;
    })
    .join("\n");

  return html;
}
