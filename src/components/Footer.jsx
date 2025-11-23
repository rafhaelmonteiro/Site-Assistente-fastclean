import React from "react";
import SITE from "../data/site";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #e5e7eb", background: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "24px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <small>
          © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
        </small>
        <small>Política de Privacidade</small>
      </div>
    </footer>
  );
}
