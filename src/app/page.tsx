import Link from "next/link";
import Image from "next/image"; // Diimpor untuk optimasi pemuatan banner
import { getAllPosts } from "@/lib/posts";
import { categoryMeta } from "@/lib/types";
import PostCard from "@/components/PostCard";

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const rest = posts.slice(1, 7);

  return (
    <div style={{ maxWidth: "768px", margin: "0 auto", padding: "3rem 1rem" }}>
      {/* Hero */}
      <section style={{ marginBottom: "3rem", textAlign: "center" }}>
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "28px",
            margin: "0 auto 1.25rem",
            boxShadow: "0 10px 30px -5px rgba(99,102,241,0.4)",
          }}
        >
          <img src="./favicon.ico" alt="moai" style={{ width: "32px", height: "32px" }} />
        </div>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 800,
            color: "#f1f5f9",
            marginBottom: "0.75rem",
            letterSpacing: "-0.02em",
          }}
        >
          Halo, saya{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #818cf8, #c084fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Gebe
          </span>{" "}
          👋
        </h1>
        <p
          style={{
            color: "#94a3b8",
            fontSize: "1.05rem",
            maxWidth: "480px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Junior Dev &amp; Audio Enthusiast. Di sini gwehj nulis soal teknologi,
          kehidupan sehari-hari, dan dunia audio. Santai aaa 🎙️💻
        </p>

        {/* Category pills */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            justifyContent: "center",
            marginTop: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          {(Object.entries(categoryMeta) as [string, typeof categoryMeta[keyof typeof categoryMeta]][]).map(([key, meta]) => (
            <Link
              key={key}
              href={`/kategori/${key}`}
              style={{
                padding: "6px 16px",
                borderRadius: "999px",
                background: "#1e293b",
                border: "1px solid #334155",
                color: "#94a3b8",
                fontSize: "0.875rem",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
            >
              {meta.emoji} {meta.label}
            </Link>
          ))}
        </div>
      </section>

      {/* 🚀 GLOBAL HEADER BANNER AFILIASI (KENCENG SOLUSINDO) */}
      <section style={{ marginBottom: "3rem" }}>
        <a 
          href="https://member.kencengsolusindo.co.id/aff.php?aff=406" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ 
            display: "block", 
            overflow: "hidden", 
            borderRadius: "12px", 
            border: "1px solid #1e293b",
            cursor: "pointer"
          }}
        >
          <Image 
            src="https://cdn.punyagebe.my.id/banner-affiliate.png" 
            alt="Rekomendasi Cloud Hosting & VPS Premium Murah - Kenceng Solusindo" 
            width={1024} 
            height={576} 
            layout="responsive"
            priority // Memaksa gambar dimuat instan di halaman utama
            style={{ borderRadius: "12px", objectFit: "cover", display: "block" }}
          />
        </a>
      </section>

      {/* Featured post */}
      {featured && (
        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#6366f1",
              marginBottom: "1rem",
            }}
          >
            ✨ Post Terbaru
          </h2>
          <PostCard post={featured} featured />
        </section>
      )}

      {/* All posts grid */}
      {rest.length > 0 && (
        <section>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1rem",
            }}
          >
            <h2
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#64748b",
              }}
            >
              Semua Post
            </h2>
            <Link
              href="/blog"
              style={{
                fontSize: "0.8rem",
                color: "#818cf8",
                textDecoration: "none",
              }}
            >
              Lihat semua →
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {posts.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 1rem",
            color: "#475569",
          }}
        >
          <p style={{ fontSize: "3rem", marginBottom: "1rem" }}>✍️</p>
          <p>Belum ada post. Yuk mulai nulis!</p>
        </div>
      )}
    </div>
  );
}
