import React from "react";
import fastcleanlogo from "../assets/fastcleanlogo.jpeg";
import SITE from "../data/site";

const linkStyle = {
  color: "#374151",
  textDecoration: "none",
  fontWeight: 600,
};

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <img
            src={fastcleanlogo}
            alt="Logo FastClean"
            style={{ width: 180, height: 52, objectFit: "cover", borderRadius: 8 }}
          />
          <strong>{SITE.name}</strong>
        </div>

        <nav
          style={{
            display: "flex",
            gap: 18,
          }}
        >
          <a href="#servicos" style={linkStyle}>
            Serviços
          </a>
          <a href="#portfolio" style={linkStyle}>
            Portfólio
          </a>
          <a href="#contato" style={linkStyle}>
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
}
