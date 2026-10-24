import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #1e293b",
        padding: "2rem 1rem",
        textAlign: "center",
        color: "#475569",
        fontSize: "0.875rem",
      }}
    >
      <div style={{ maxWidth: "768px", margin: "0 auto" }}>
        <p>
          © {new Date().getFullYear()}{" "}
          <Link
            href="/"
            style={{ color: "#6366f1", textDecoration: "none" }}
          >
            punyagebe.my.id
          </Link>{" "}
          · Dibuat dengan ☕ &amp; Next.js
        </p>
        <div style={{ marginTop: "0.5rem", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="https://github.com/gebrann"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#64748b", textDecoration: "none" }}
          >
            GitHub
          </a>
          <a
            href="https://wiw.my.id"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#64748b", textDecoration: "none" }}
          >
            WIW Digital
          </a>
          <a
            href="https://member.kencengsolusindo.co.id/aff.php?aff=406"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#64748b", textDecoration: "none", fontWeight: "500" }}
          </a>
            Kenceng Solusindo
          </a>
        </div>
      </div>
    </footer>
  );
}
