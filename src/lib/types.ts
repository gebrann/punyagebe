// Shared types — no Node.js imports, safe for both client and server
export type Category = "teknologi" | "personal" | "audio";

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: Category;
  readingTime: string;
  content: string;
  tags?: string[];
}

export const categoryMeta: Record<
  Category,
  { label: string; emoji: string; color: string }
> = {
  teknologi: { label: "Teknologi", emoji: "💻", color: "indigo" },
  personal: { label: "Personal", emoji: "🙌", color: "purple" },
  audio: { label: "Audio", emoji: "🎙️", color: "pink" },
};
