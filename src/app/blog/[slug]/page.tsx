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

  // Cast safe untuk property tambahan seperti image
  const postData = post as Record<string, any>;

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

  // Convert markdown to HTML (dengan parser gambar yang bener)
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
            marginBottom: "1.5rem",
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

        {/* Featured Image (Aman dari Error TypeScript) */}
        {postData.image && (
          <div
            style={{
              marginTop: "1.5rem",
              borderRadius: "12px",
              overflow: "hidden",
              border: "1px solid #1e293b",
            }}
          >
            <img
              src={postData.image}
              alt={post.title}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                maxHeight: "450px",
                objectFit: "cover",
              }}
            />
          </div>
        )}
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

// Markdown → HTML dengan escaping dan URL allowlist
function markdownToHtml(md: string): string {
  const safeUrl = (value: string): string | null => {
    const url = value.trim().replace(/&amp;/g, "&");
    if (!url || /[\\\\\\u0000-\\u001f]/.test(url)) return null;

    if (/^https?:\\/\\//i.test(url) || /^mailto:/i.test(url)) {
      try {
        const parsed = new URL(url);
        if (["http:", "https:", "mailto:"].includes(parsed.protocol)) return url;
      } catch {
        return null;
      }
    }

    if (url.startsWith("/") && !url.startsWith("//") && !url.startsWith("/\\\\\\")) return url;
    if (url.startsWith("#")) return url;
    return null;
  };

  const escapeHtml = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  let source = md
    .replace(/<img\\b([^>]*)\\/?\\s*>/gi, (_match, attrs: string) => {
      const src = attrs.match(/\\bsrc\\s*=\\s*(["'])(.*?)\\1/i)?.[2];
      if (!src) return "";
      const url = safeUrl(src);
      if (!url) return "";
      const alt = attrs.match(/\\balt\\s*=\\s*(["'])(.*?)\\1/i)?.[2] ?? "";
      const safeAlt = alt.replace(/[\\]\\[]/g, "\\\\$&");
      const safeMarkdownUrl = url.replace(/[()]/g, (char) => encodeURIComponent(char));
      return " ![" + safeAlt + "](" + safeMarkdownUrl + ") ";
    })
    .replace(/<\\/?(?:i|em)>/gi, "*")
    .replace(/<\\/?(?:b|strong)>/gi, "**")
    .replace(/<br\\s*\\/?\\s*>/gi, "\\n")
    .replace(/<blockquote\\b[^>]*>/gi, "")
    .replace(/<\\/blockquote>/gi, "")
    .replace(/<!--[\\s\\S]*?-->/g, "")
    .replace(/<\\/?[a-z][^>]*>/gi, "");

  source = escapeHtml(source);

  let html = source
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/\\*\\*\\*(.+?)\\*\\*\\*/g, "<strong><em>$1</em></strong>")
    .replace(/\\*\\*(.+?)\\*\\*/g, "<strong>$1</strong>")
    .replace(/\\*(.+?)\\*/g, "<em>$1</em>")
    .replace(/\`(.+?)\`/g, "<code>$1</code>")
    .replace(/!\\[(.*?)\\]\\((.*?)\\)/g, (_match, alt: string, rawUrl: string) => {
      const url = safeUrl(rawUrl);
      return url ? '<img src="' + escapeHtml(url) + '" alt="' + alt + '" style="width: 100%; height: auto; border-radius: 8px; margin: 1.5rem 0; border: 1px solid #1e293b;" />' : "";
    })
    .replace(/\\[(.+?)\\]\\((.+?)\\)/g, (_match, label: string, rawUrl: string) => {
      const url = safeUrl(rawUrl);
      return url ? '<a href="' + escapeHtml(url) + '" rel="nofollow noopener noreferrer" style="color: #818cf8; text-decoration: underline;">' + label + '</a>' : label;
    })
    .replace(/^&gt; (.+)$/gm, '<blockquote style="border-left: 4px solid #818cf8; padding-left: 1rem; color: #94a3b8; font-style: italic; margin: 1rem 0;">$1</blockquote>')
    .replace(/^\\- (.+)$/gm, "<li>$1</li>")
    .replace(/^\\d+\\. (.+)$/gm, "<li>$1</li>")
    .replace(/^---$/gm, "<hr style='border-color: #1e293b; margin: 2rem 0;' />")
    .split("\\n\\n")
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("<")) return trimmed;
      if (trimmed.includes("<li>")) return '<ul style="padding-left: 1.5rem; margin: 1rem 0;">' + trimmed + "</ul>";
      return '<p style="line-height: 1.7; color: #cbd5e1; margin-bottom: 1.25rem;">' + trimmed.replace(/\\n/g, "<br />") + "</p>";
    })
    .join("\\n");

  return html;
}
