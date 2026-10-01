import type { Metadata } from "next";
import TentangContent from "./TentangContent";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Siapa itu Gebe?",
};

export default function TentangPage() {
  return <TentangContent />;
}
