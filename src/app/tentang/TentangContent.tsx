"use client";

export default function TentangContent() {
  return (
    <div style={{ maxWidth: "768px", margin: "0 auto", padding: "3rem 1rem" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: "3rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "96px",
            height: "96px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "40px",
            marginBottom: "1.5rem",
            boxShadow: "0 15px 40px -8px rgba(99,102,241,0.5)",
          }}
        >
          🗿
        </div>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 800,
            color: "#f1f5f9",
            marginBottom: "0.5rem",
          }}
        >
          Gebe
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "1rem" }}>
          Junior Dev &amp; Audio Enthusiast 🎙️💻
        </p>
      </div>

      {/* Bio */}
      <div
        style={{
          background: "#1e293b",
          border: "1px solid #334155",
          borderRadius: "16px",
          padding: "2rem",
          marginBottom: "1.5rem",
          lineHeight: 1.8,
          color: "#cbd5e1",
        }}
      >
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#f1f5f9",
            marginBottom: "1rem",
          }}
        >
          👋 Halo!
        </h2>
        <p style={{ marginBottom: "1rem" }}>
          Saya Gebe, seorang junior developer yang lagi suka-sukanya ngulik
          hal-hal baru di dunia teknologi dan audio. Blog ini jadi tempat saya
          nulis apa aja — dari pengalaman coding, hal-hal yang dipelajari,
          sampai ocehan random soal kehidupan sehari-hari.
        </p>
        <p style={{ marginBottom: "1rem" }}>
          Kalau di luar ngoding, biasanya saya lagi oprekan plugin audio,
          dengerin podcast, atau nyoba setup mic baru. Audio engineering itu
          seru banget — hampir kayak debugging tapi buat kuping 😄
        </p>
        <p>
          Blog ini dibuat pakai{" "}
          <strong style={{ color: "#818cf8" }}>Next.js</strong> dan di-host di{" "}
          <strong style={{ color: "#818cf8" }}>Cloudflare Pages</strong>. Kalau
          mau ngobrol, cek link di bawah ya!
        </p>
      </div>

      {/* Links — using CSS class for hover */}
      <style>{`
        .social-link {
          display: flex;
          align-items: center;
          gap: 14px;
          background: #1e293b;
          border: 1px solid #334155;
          border-radius: 12px;
          padding: 1rem 1.25rem;
          text-decoration: none;
          color: inherit;
          transition: all 0.2s;
        }
        .social-link:hover {
          border-color: #6366f1;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px -8px rgba(99,102,241,0.3);
        }
      `}</style>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {[
          {
            href: "https://github.com/gebrann",
            icon: "💻",
            title: "GitHub",
            desc: "Lab oprekan & code",
          },
          {
            href: "https://wiw.my.id",
            icon: "🌐",
            title: "WIW Digital",
            desc: "Projects & web builder",
          },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <span style={{ fontSize: "1.5rem" }}>{link.icon}</span>
            <div>
              <p
                style={{
                  fontWeight: 600,
                  color: "#f1f5f9",
                  fontSize: "0.95rem",
                }}
              >
                {link.title}
              </p>
              <p style={{ fontSize: "0.8rem", color: "#64748b" }}>
                {link.desc}
              </p>
            </div>
            <span style={{ marginLeft: "auto", color: "#475569" }}>↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
