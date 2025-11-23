import React from "react";
import Container from "./Container";

export default function TrustBadges() {
  const badges = [
    { icon: "✓", label: "Conforme ANVISA e ABNT" },
    { icon: "🔧", label: "Equipe Técnica Especializada" },
    { icon: "📸", label: "Relatório Fotográfico Completo" },
    { icon: "⚡", label: "Atendimento em até 2 Horas" },
  ];

  return (
    <Container>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 20,
          textAlign: "center",
        }}
      >
        {badges.map((b, i) => (
          <div
            key={i}
            style={{
              padding: "20px 14px",
              borderRadius: 14,
              background: "#ffffff",
              border: "1px solid #e5e7eb",
            }}
          >
            <div style={{ fontSize: 28, color: "#2563eb" }}>{b.icon}</div>
            <div
              style={{
                marginTop: 8,
                fontWeight: 600,
                color: "#1f2937",
                fontSize: 15,
              }}
            >
              {b.label}
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
