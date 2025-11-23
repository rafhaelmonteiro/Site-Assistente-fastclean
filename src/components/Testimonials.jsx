import React from "react";
import Container from "./Container";

export default function Testimonials() {
  const reviews = [
    {
      nome: "Keylla Cristina",
      cargo: "Empresária",
      foto:
        "https://lh3.googleusercontent.com/a-/ALV-UjVm60aQvx1RDDi5ZgokW1h7Qq_5McWHxvlNOXpBlRLJy1tlWlCv=w72-h72-p-rp-mo-br100",
      texto:
        "Ótimo atendimento e um trabalho de qualidade, irei contratar novamente!",
      estrelas: 5,
    },
    {
      nome: "José Junior",
      cargo: "Empresário",
      foto:
        "https://lh3.googleusercontent.com/a-/ALV-UjVixz_LVlrIkOvXkVqRW2sQpTDmAT-Mo9oxzvNsxBeRjIS0cwSm=w72-h72-p-rp-mo-br100",
      texto:
        "Excelente trabalho realizado, estrutura e profissionais de primeira. Super recomendo.",
      estrelas: 5,
    },
    {
      nome: "Ubiratan Aguiar",
      cargo: "Gerente de Restaurante",
      foto:
        "https://lh3.googleusercontent.com/a-/ALV-UjWdYGYwz_LLMTFbzHeQ0K9HPhNOAgja4rlRtwDSzFksunSOWV-3=w72-h72-p-rp-mo-ba3-br100",
      texto:
        "Ofereci o serviço a terceiros, devido eu já ter usado os serviços do mesmo. Eu e um amigo viramos clientes.",
      estrelas: 5,
    },
  ];

  return (
    <section style={{ background: "#0C6FA8", padding: "10px 0" }}>
      <Container>
        <h2
          style={{
            textAlign: "center",
            color: "white",
            fontSize: 32,
            marginBottom: 10,
          }}
        >
          O que nossos clientes dizem
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 24,
          }}
        >
          {reviews.map((d, i) => (
            <div
              key={i}
              style={{
                background: "white",
                borderRadius: 14,
                padding: "24px 20px",
                boxShadow: "0 6px 18px rgba(0,0,0,.12)",
              }}
            >
              <div style={{ marginBottom: 12 }}>
                <div style={{ color: "#FFD700", fontSize: 20 }}>
                  {"★".repeat(d.estrelas)}
                </div>
              </div>

              <p
                style={{
                  fontSize: 16,
                  color: "#1E3A5F",
                  marginBottom: 14,
                  lineHeight: 1.55,
                }}
              >
                {d.texto}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <img
                  src={d.foto}
                  alt={d.nome}
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "3px solid #0C6FA8",
                  }}
                />

                <div>
                  <strong
                    style={{
                      fontSize: 18,
                      color: "#0C4A6E",
                      display: "block",
                    }}
                  >
                    {d.nome}
                  </strong>
                  <span style={{ fontSize: 14, color: "#475569" }}>
                    {d.cargo}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
