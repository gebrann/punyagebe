import { getPostsByCategory } from "@/lib/posts";
import { categoryMeta, type Category } from "@/lib/types";
import PostCard from "@/components/PostCard";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

const validCategories: Category[] = ["teknologi", "personal", "audio"];

export async function generateStaticParams() {
  return validCategories.map((c) => ({ slug: c }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!validCategories.includes(slug as Category)) return {};
  const meta = categoryMeta[slug as Category];
  return {
    title: `Kategori: ${meta.label}`,
    description: `Semua tulisan Gebe tentang ${meta.label}.`,
  };
}

export default async function KategoriPage({ params }: Props) {
  const { slug } = await params;

  if (!validCategories.includes(slug as Category)) notFound();

  const category = slug as Category;
  const posts = getPostsByCategory(category);
  const meta = categoryMeta[category];

  return (
    <div style={{ maxWidth: "768px", margin: "0 auto", padding: "3rem 1rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
          {meta.emoji}
        </p>
        <h1
          style={{
            fontSize: "1.875rem",
            fontWeight: 800,
            color: "#f1f5f9",
            marginBottom: "0.5rem",
          }}
        >
          {meta.label}
        </h1>
        <p style={{ color: "#94a3b8" }}>
          {posts.length} tulisan dalam kategori ini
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
          <p>Belum ada post di kategori ini.</p>
        </div>
      )}
    </div>
  );
}
