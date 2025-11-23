import React from "react";
import Container from "./Container";

export default function Services() {
  const services = [
    { t: "Limpeza Profissional", d: "Higienização completa e ágil de coifas, dutos e exaustores." },
    { t: "Reparo e Manutenção", d: "Manutenção preventiva e corretiva para evitar falhas e paradas." },
    { t: "Criação e Instalação", d: "Projetos sob medida de sistemas de exaustão e coifas." },
    { t: "Inspeção e Testes", d: "Emissão de laudos e certificação de eficiência do sistema." },
  ];

  return (
    <Container id="servicos">
      <h2 style={{ fontSize: 28, marginTop: 0 }}>Serviços</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginTop: 24,
        }}
      >
        {services.map((s, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              padding: "24px 20px",
              background: "#ffffff",
              textAlign: "left",
            }}
          >
            <strong style={{ display: "block", marginBottom: 6, fontSize: 16 }}>
              {s.t}
            </strong>
            <span style={{ color: "#4b5563", fontSize: 15 }}>{s.d}</span>
          </div>
        ))}
      </div>
    </Container>
  );
}
