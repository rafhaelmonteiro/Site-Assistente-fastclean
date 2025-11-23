import React from "react";
import Container from "./Container";
import SITE from "../data/site";
import equipe from "../assets/equipe.jpeg";

const ctaPrimary = {
  background: "#26cf3f",
  color: "white",
  padding: "12px 18px",
  borderRadius: 10,
  textDecoration: "none",
  fontWeight: 700,
};

export default function Contact() {
  const fc = `https://wa.me/${SITE.cleanPhone}?text=${encodeURIComponent(
    SITE.whatsappMsg
  )}`;

  return (
    <Container id="contato">
      <h2 style={{ fontSize: 28, marginTop: 0 }}>Contato</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
        }}
      >
        <div style={{ fontSize: 15 }}>
          <p>
            <strong>WhatsApp:</strong>{" "}
            <a href={fc} target="_blank" rel="noreferrer" style={{ color: "#2563eb" }}>
              {SITE.phone}
            </a>
          </p>

          <p>
            <strong>E-mail:</strong>{" "}
            <a href={`mailto:${SITE.email}`} style={{ color: "#2563eb" }}>
              {SITE.email}
            </a>
          </p>

          <p>
            <strong>Endereço:</strong> {SITE.address}
          </p>

          <p>
            <strong>Instagram:</strong>{" "}
            <a href={SITE.instagram} target="_blank" rel="noreferrer" style={{ color: "#2563eb" }}>
              {SITE.instagram}
            </a>
          </p>
        </div>

        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: 12,
            padding: "24px 20px",
            background: "#ffffff",
            boxShadow: "0 4px 12px rgba(0,0,0,.08)",
          }}
        >
          <p style={{ marginTop: 0 }}>Prefere falar agora?</p>

          <a href={fc} target="_blank" rel="noreferrer" style={ctaPrimary}>
            Chamar no WhatsApp
          </a>

          <img
            src={equipe}
            alt="Equipe"
            style={{
              width: "100%",
              maxHeight: 160,
              objectFit: "cover",
              borderRadius: 12,
              marginTop: 16,
            }}
          />
        </div>
      </div>
    </Container>
  );
}
